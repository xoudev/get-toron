# get-toron

Site vitrine et vitrine produit interactive de **[Toron](https://github.com/xoudev/Toron)**, plateforme GRC/SMSI/RSSI française auto-hébergée (ISO/IEC 27001:2022, NIS 2 / ReCyF, RGPD, ISO 9001, EBIOS RM).

## Contenu

- **Ouverture et transition chromatique** : Nocturnal Ink (`#090B0E`), Alabaster (`#EEEDE6`) et Acid Volt (`#D8FF3E`), chorégraphiée au scroll avec GSAP ScrollTrigger et Lenis.
- **Vitrine produit Toron (4 actes)** : captures Retina 2× de l'application réelle, bascule live Sombre / Alabaster, scène EBIOS RM, détail micro-UI et workflow NIS 2.
- **Démonstration interactive** : mutualisation multi-référentiels (1 contrôle vers 4 normes), calculateur de chronologie NIS 2 (24h / 72h / J+30) et vérification du poinçon SHA-256.
- **Finale WebGL** : horizon perspective GLSL analytique (Three.js) et liens vers le dépôt [xoudev/Toron](https://github.com/xoudev/Toron).

## Développement local

```bash
npm install
npm run dev
```

## Build production

```bash
npm run build
npm run preview
```
