# Brief : finir le Reel Meller de @nik4artists sur ce PC

Tu reprends un travail commencé dans une autre session. Tout le contexte est ici. Réponds en français, en messages courts.

## Qui et pourquoi
- Nik, créateur de contenu (chaîne YouTube anonyme dont il vit). Il relance son Instagram **@nik4artists** comme une **vitrine active** : montrer qu'il est un créateur pro qui vit de ses créations (marques, événements, sorties).
- Ton voulu : **créateur pro, détaché, informatif**. Pas de ton influenceur (« craqué », « la déco est folle » ont été refusés). Un texte n'apparaît que s'il apporte une info : où, quoi, combien.

## Direction artistique (fixée, ne pas la changer)
- **Une seule couleur** : bleu électrique `#2337FF`.
- **Titres bleus** : police **Mr Dafoe** (Google Fonts), grands, légèrement penchés (-6° à -9°), effet d'encre qui bave. Ils apparaissent 3 à 5 images après la coupe, avec un fondu de 2 images.
- **Petit texte** : Archivo 700, blanc, en capitales espacées (letter-spacing 0,12 em), léger ombrage.
- **Signature** : « Nik » en Mr Dafoe bleu.
- **Formats** : carrousel 4:5 (1080 × 1350), « scindé » (3 bandes horizontales noir et blanc dans une image 4:5), Reels 9:16 (1080 × 1920).
- Le texte ne va jamais sur un visage ni sur le sujet. Pas de bleu sur un fond bleu ou noir.
- Musique ajoutée dans Instagram (bibliothèque), pas dans l'export.

## Le Reel Meller (v5, environ 26 s, 30 i/s)
Visite de la boutique Meller, 19 rue des Rosiers, Paris 4e, le 14 novembre. C'est la **première boutique Meller en France** (la 4e de la marque).

| # | Plan | Source (in › durée, en images à 30 i/s) | Texte |
|---|------|-------------------------------------------|-------|
| 1 | Devanture | fichier contenant `489002D5` · 45 › 84 | bleu « Meller · 1re en France » + blanc « 19 rue des Rosiers · Le Marais, Paris » (`calque_1b_meller.png`) |
| 2 | On pousse la porte | `489002D5` · 153 › 66 | aucun |
| 3-4 | Clic + flash qui scintille, puis rayons | `489002D5` · 285 › 30 + `flash_flicker.mov` (8 images) | aucun, un son de déclic sur le flash |
| 5 | Essai des lunettes | `IMG_0679` · 255 › 105 | aucun |
| 6 | Modèle 1 présenté | `IMG_0680` · 54 › 84 | bleu « n°1 » + blanc « Il me présente ses modèles » (`calque_5a_modele1.png`) |
| 7 | Déco (licorne géante) | `IMG_0690` · 0 › 105 | blanc « Une licorne géante au milieu des rayons » (`calque_4b_deco_info.png`) |
| 8 | La paire achetée et l'offre | `IMG_0680` · 195 › 90 | bleu « 49 € » + blanc « La n°2 · une achetée, une offerte » (`calque_6b_offre.png`) |
| 9 | La boîte en main | `IMG_0692` · 90 › 120 | blanc « Deux paires plus tard » (`calque_8_deux_paires.png`) |
| 10 | Dehors, les boîtes en main | **plan à trouver** · 90 images | blanc « Meller · 19 rue des Rosiers, Paris 4e » + « Nik » (`calque_7_sortie.png`) |

- **Couverture** : `couverture_meller_paris.jpg` (« Meller » + « Paris » en bleu).
- **Légende Instagram** : « Meller Paris, la première boutique de la marque en France. 19 rue des Rosiers, Paris 4e. Une paire achetée, une offerte : 49 €. » Ajouter « Collaboration commerciale » si Meller a offert quelque chose.

## Ce qui reste à faire, dans l'ordre
1. Les rushs sont dans `C:\Users\GAMER\Downloads\Parisnov\Meller\`. Le dossier `Reel_Meller_DaVinci` doit être décompressé dedans.
2. **Trouver les plans manquants** dans ce dossier : une vraie **devanture**, un **travelling des rayons** et un plan **dehors avec les boîtes**. Les heures de tournage aident : 0679 à 11 h 03, 0680 à 11 h 04, 0690 à 11 h 19, 0692 à 11 h 20, et la sortie vient après 11 h 20.
3. Pour chaque plan, prendre **le passage le plus stable et le plus beau**, où l'on voit bien le sujet. Méthode déjà utilisée : ffmpeg à 10 i/s en 72 × 128 gris, différence moyenne entre images, fenêtre la plus basse.
4. Mettre à jour `Construire_Reel_Meller.lua` (tableau `shots`, et `keys` si de nouveaux fichiers s'ajoutent), puis le lancer dans Resolve : copier le script dans `%APPDATA%\Blackmagic Design\DaVinci Resolve\Support\Fusion\Scripts\Edit\`, puis Espace de travail › Scripts › Edit. Sinon, importer `Reel_Meller.fcpxml` (Fichier › Importer › Timeline).
5. Dans Resolve : fondus de 2 images sur les titres, déclic sur le flash, étalonnage léger (contraste et saturation, même nœud partout).
6. Export : H.264, 1080 × 1920, 30 i/s, **sans musique**.

## Attention
- Le script Lua et le FCPXML n'ont pas encore été testés dans Resolve. Vérifier le résultat et corriger si besoin.
- Les noms de fichiers sur le PC peuvent différer des noms reçus (`IMG_06791.mov` contre `IMG_0679.MOV`). Le script cherche par morceau de nom.
- Photo de profil choisie : sa photo d'origine avec une couronne et des étoiles au crayon bleu (`pp_H_photo_couronne_etoiles.jpg`, envoyée dans l'autre conversation).
