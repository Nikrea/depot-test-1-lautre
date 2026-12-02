-- Construire_Reel_Meller.lua
-- Builds the Meller Reel directly inside DaVinci Resolve (Lua, no install needed).
-- Run it from Resolve: Workspace > Scripts > Construire_Reel_Meller

local MELLER = [[C:\Users\GAMER\Downloads\Parisnov\Meller\]]
local PKG    = MELLER .. [[Reel_Meller_DaVinci\]]

local resolve = Resolve()
if not resolve then print("Resolve introuvable : lance ce script depuis Espace de travail > Scripts.") return end
local pm = resolve:GetProjectManager()

-- 1. Project: 1080 x 1920, 30 fps
local proj = pm:CreateProject("Reel Meller")
if not proj then proj = pm:LoadProject("Reel Meller") end
if not proj then print("Impossible de créer ou d'ouvrir le projet « Reel Meller ».") return end
proj:SetSetting("timelineFrameRate", "30")
proj:SetSetting("timelineResolutionWidth", "1080")
proj:SetSetting("timelineResolutionHeight", "1920")
pcall(function() proj:SetSetting("timelineInputResMismatchBehavior", "scaleToFill") end)

-- 2. Find the source videos by a piece of their name (works even if the exact file names differ)
local keys = { A = "489002D5", B = "0679", C = "0680", D = "0690", E = "0692" }
local found = {}
local entries = bmd.readdir(MELLER .. "*") or {}
for _, e in ipairs(entries) do
  local name = e.Name or ""
  local low = string.lower(name)
  if not e.IsDir and (low:sub(-4) == ".mov" or low:sub(-4) == ".mp4") then
    for k, piece in pairs(keys) do
      if not found[k] and string.find(name, piece, 1, true) then found[k] = MELLER .. name end
    end
  end
end
for k, piece in pairs(keys) do
  if not found[k] then print("Vidéo introuvable dans le dossier Meller : fichier contenant « " .. piece .. " ».") end
end

-- 3. Import media
local mp = proj:GetMediaPool()
local function import(path)
  local items = mp:ImportMedia({ path })
  if items and items[1] then return items[1] end
  print("Import impossible : " .. path) return nil
end
local clip = {}
for k, path in pairs(found) do clip[k] = import(path) end
local layer = {
  meller  = import(PKG .. [[calques\calque_1b_meller.png]]),
  modele1 = import(PKG .. [[calques\calque_5a_modele1.png]]),
  deco    = import(PKG .. [[calques\calque_4b_deco_info.png]]),
  offre   = import(PKG .. [[calques\calque_6b_offre.png]]),
  paires  = import(PKG .. [[calques\calque_8_deux_paires.png]]),
  sortie  = import(PKG .. [[calques\calque_7_sortie.png]]),
}
local flash = import(PKG .. "flash_flicker.mov")

-- 4. Timeline with 3 video tracks
local tl = mp:CreateEmptyTimeline("Reel Meller v5")
if not tl then print("Impossible de créer la timeline (elle existe peut-être déjà).") return end
proj:SetCurrentTimeline(tl)
tl:AddTrack("video") ; tl:AddTrack("video")
local t0 = tl:GetStartFrame()

-- { source, in (frames), duration (frames), title layer }
local shots = {
  { "A",  45,  84, "meller"  }, -- 1 Devanture
  { "A", 153,  66, nil       }, -- 2 On pousse la porte
  { "A", 285,  30, nil       }, -- 3-4 Flash + rayons
  { "B", 255, 105, nil       }, -- 5 Essai
  { "C",  54,  84, "modele1" }, -- 6 Modèle 1
  { "D",   0, 105, "deco"    }, -- 7 Déco
  { "C", 195,  90, "offre"   }, -- 8 La n°2 et l'offre 49 €
  { "E",  90, 120, "paires"  }, -- 9 La boîte
  { nil,   0,  90, "sortie"  }, -- 10 Dehors : plan à ajouter
}
local DELAY = 4 -- titles land 4 frames after the cut

local pos = 0
for i, s in ipairs(shots) do
  local src, inF, dur, title = s[1], s[2], s[3], s[4]
  if src and clip[src] then
    mp:AppendToTimeline({ { mediaPoolItem = clip[src], startFrame = inF, endFrame = inF + dur - 1,
                            trackIndex = 1, recordFrame = t0 + pos, mediaType = 1 } })
  end
  if title and layer[title] then
    mp:AppendToTimeline({ { mediaPoolItem = layer[title], startFrame = 0, endFrame = dur - DELAY - 1,
                            trackIndex = 2, recordFrame = t0 + pos + DELAY, mediaType = 1 } })
  end
  if i == 3 and flash then
    mp:AppendToTimeline({ { mediaPoolItem = flash, startFrame = 0, endFrame = 7,
                            trackIndex = 3, recordFrame = t0 + pos, mediaType = 1 } })
  end
  pos = pos + dur
end

print("Reel Meller construit : " .. pos .. " images (" .. string.format("%.1f", pos / 30) .. " s).")
print("Reste à faire : fondus de 2 images sur les titres, déclic sur le flash, étalonnage, plan « Dehors ».")
