# Weihnachtskonzert 2026 – Stimme Afrikas e.V.

Programme numérique du concert : https://monsieur-v237.github.io/site-concert/
Site statique (HTML, CSS, JavaScript), sans framework ni étape de compilation. Hébergement : GitHub Pages, branche `main`.

| Fichier | Rôle |
|---|---|
| `js/programm.js` | **Le programme** : chants, ordre, compositeurs, descriptions, paroles |
| `js/texte.js` | Traductions DE / EN / FR de l'interface |
| `index.html` | Structure de la page |
| `css/stil.css` | Mise en page, couleurs, impression |
| `js/app.js` | Affichage, langues, navigation, partage |
| `sw.js` | Consultation hors connexion |

## Modification de dernière minute
Ouvrir `js/programm.js` sur GitHub, cliquer sur le crayon, modifier, puis « Commit changes ».
Supprimer ou déplacer un bloc `{ titel: … },` suffit : la numérotation se refait seule. En ligne après une à deux minutes.

Après le remplacement d'une image ou d'une police, augmenter le numéro de `CACHE` dans `sw.js`.

Police : Alegreya et Alegreya Sans (SIL Open Font License, `fonts/LICENSE-OFL.txt`).
