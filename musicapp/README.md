# AfroSoul 🎵
> Application web de musique — Musique Africaine

## Structure des fichiers

```
musicapp/
├── index.html              ← Page principale
├── css/
│   └── style.css           ← Tous les styles
├── js/
│   └── app.js              ← Toute la logique (lecture, UI, visualiseur)
└── assets/
    ├── images/             ← Photos des artistes
    │   ├── Davido.png
    │   ├── Fally_Ipupa.png
    │   ├── Oumou-Sangare.webp
    │   └── Ernesto_Djedje.jpg
    └── audio/              ← Fichiers audio (.mp3)
        ├── davido.mp3
        ├── fally.mp3
        ├── oumou.mp3
        └── ernesto.mp3
```

## Fonctionnalités

- **Lecteur audio complet** — lecture, pause, suivant, précédent
- **Mode aléatoire & répétition**
- **Visualiseur de fréquences** animé en temps réel (Web Audio API)
- **3 vues** : Accueil, Artistes, Playlist
- **Playlist personnalisée** — ajouter/retirer des titres
- **Raccourcis clavier** : `Espace` (play/pause), `→` (suivant), `←` (précédent)
- **Responsive** — mobile, tablette, desktop
- **File d'attente** visible dans la barre latérale

## Lancement

Ouvrir `index.html` directement dans un navigateur moderne.

> ⚠️ Pour que l'audio fonctionne correctement (Web Audio API + fichiers locaux), 
> il est recommandé de servir via un serveur local :
> ```bash
> # Python
> python3 -m http.server 8080
> # Node.js
> npx serve .
> ```
> Puis ouvrir `http://localhost:8080`

## Ajouter des artistes

Dans `js/app.js`, ajouter un objet au tableau `TRACKS` :

```js
{
  id: 5,
  title: 'Titre de la chanson',
  artist: 'Nom de l\'artiste',
  genre: 'Genre musical',
  origin: 'Pays',
  image: 'assets/images/photo.jpg',
  audio: 'assets/audio/fichier.mp3',
  bio: 'Biographie courte...',
  color: ['#1a0a00', '#0a0a1a'],   // couleurs de fond pour la carte vedette
}
```

## Technologies

- HTML5, CSS3, JavaScript vanilla (aucune dépendance)
- Web Audio API (visualiseur fréquentiel)
- Canvas 2D (vague animée + visualiseur)
- Google Fonts : Plus Jakarta Sans + Inter
