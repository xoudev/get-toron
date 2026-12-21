# get-toron

Site vitrine et démonstrateur produit interactif de **[Toron](https://github.com/xoudev/Toron)**, plateforme française de conformité GRC / SMSI / QMS auto-hébergée (ISO/IEC 27001:2022, NIS 2 / ReCyF, DORA, SecNumCloud 3.2, RGPD, EU AI Act 2024/1689, SOC 2, HDS, ISO 9001/22301/27701).

- **Dépôt produit principal** : [github.com/xoudev/Toron](https://github.com/xoudev/Toron)
- **Dépôt vitrine** : [github.com/xoudev/get-toron](https://github.com/xoudev/get-toron)
- **Notes de direction artistique** : [DESIGN.md](./DESIGN.md)

## Architecture et direction visuelle

Le site est conçu comme une application statique légère (zéro framework CSS, zéro dépendance UI externe, zéro traceur tiers) articulée autour de trois polarités chromatiques et de six actes continus pilotés au scroll par GSAP ScrollTrigger et Lenis :

- **Nocturnal Ink** (`#090B0E`, surface `#11151B`, texte `#F2F1EC`) : ouverture WebGL, chambre d'exposition, scène produit sombre et démonstrateur interactif.
- **Alabaster Curtain** (`#EEEDE6`, surface `#F8F7F2`, texte `#0B0E12`) : transition par rideau à 7 colonnes décalées vers le manifeste produit, le bandeau des normes et les 4 différenciateurs souverains.
- **Acid Volt** (`#D8FF3E`, encre `#090B0E`) : accent signature, inondation de transition à 9 barres (`mix-blend-mode: difference`) et finale WebGL analytique GLSL.
- **États sémantiques de démonstration** : `#7CE8A8` (sceau intègre / couverture complète) et `#FF6B57` (alerte / divergence SHA-256 / pratique interdite EU AI Act).
- **Typographie** : `Plus Jakarta Sans` (texte), `Doto` (affichage matriciel), `IBM Plex Mono` (code, horodatages, empreintes SHA-256 et rail `AUDIT.LOG`).
- **Accessibilité et sobriété** : respect strict de `prefers-reduced-motion: reduce`, navigation clavier complète (onglets ARIA, lien d'évitement, tiroir `<dialog>` natif sur mobile), repli mobile empilé sans débordement sous `60rem`.

## Cartographie des sections et composants

### Navigation et habillage

| Fichier | Rôle |
| --- | --- |
| `src/App.tsx` | Orchestration Lenis + GSAP ScrollTrigger, suivi du chapitre actif et assemblage des 6 actes (`#ouverture` à `#github`). |
| `src/components/BootSequence.tsx` | Rideau d'amorçage rapide (560 ms) avec compteur `000` -> `100` et marque `ToronStratesMark`, désactivé sous `prefers-reduced-motion`. |
| `src/components/OpticalCursor.tsx` | Réticule optique sur pointeur fin (`pointer: fine`) réactif aux éléments interactifs. |
| `src/components/ParoiChrome.tsx` | Barre supérieure des chapitres (`00.toron` à `05.source`), rail latéral `AUDIT.LOG` synchronisé au scroll (`>= 82rem`), dock flottant adaptatif (sombre / Alabaster / Volt) et tiroir mobile `<dialog>`. |
| `src/components/ToronMarks.tsx` | Marques vectorielles officielles de Toron : `ToronStratesMark` (logo produit 3 strates) et `ToronPoinconSeal` (poinçon réservé aux livrables scellés SHA-256). |

### Les 6 actes du parcours

| Acte | Ancre | Composant | Contenu |
| --- | --- | --- | --- |
| `00.toron` | `#ouverture` | `src/App.tsx` + `src/components/HeroShaderStage.tsx` | Scène WebGL plein écran avec réfraction optique verticale (96 cannelures GLSL) sur `public/hero-architecture.jpg`, présentation Toron et CTA vers la démo et GitHub. |
| `01.constat` | `#exposition` | `src/components/ExpositionChamber.tsx` | Chambre épinglée avec canvas particulaire réactif à la vélocité de scroll et 3 constats clés (duplication des audits, preuve unique, scellement par preuve). |
| `02.modele` | `#modele` | `src/components/AlabasterCurtain.tsx` | Transition rideau 7 colonnes vers l'univers Alabaster, bandeau défilant des normes, 2 dalles métriques (mutualisation 1 -> 10 normes, conformité opérationnelle + Document Studio v2), 4 cartes souveraines (Tori IA locale `qwen2.5:3b`, Sync CMDB & IaC, Workflows `QUAND -> SI -> ALORS`, Jira/GitHub/Linear + EU AI Act + UAR) et bandeau Security by Design (dont ClamAV fail-closed et PostgreSQL RLS). |
| `03.modules` | `#modules` | `src/components/ToronProductShowcase.tsx` | Vitrine produit en 4 séquences chorégraphiées avec captures Retina 2x réelles (`public/toron/*.png`) : (01) Cockpit & Tori IA avec bascule live Sombre / Alabaster, (02) EBIOS RM & kill chain MITRE ATT&CK, (03) Micro-UI interactive couvrant Tori IA, Sync CMDB & IaC, Workflows & Jira, EU AI Act, Revues UAR et Document Studio v2 A4, (04) Workflows visuels & chronologie NIS 2. |
| `04.demo` | `#demo` | `src/components/ToronProofStage.tsx` | Obturateur optique 12 lames ouvrant sur 4 simulateurs exécutés localement dans le navigateur : (01) Mutualisation multi-référentiels, (02) Calculateur d'échéances NIS 2 (24h / 72h / J+30), (03) Vérificateur d'empreinte WebCrypto `SHA-256` réel sur un extrait SoA Meridiane Logistics avec poinçon, (04) Qualificateur EU AI Act (2024/1689) & ISO/IEC 42001. |
| `05.source` | `#github` | `src/components/ToronFinaleWebGL.tsx` | Transition à 9 barres Volt (`mix-blend-mode: difference`) et finale WebGL avec horizon 3D analytique anti-aliasé (`fwidth` GLSL, zéro moiré), liens de déploiement et rappel de la stack Toron. |

### Feuilles de styles et ressources statiques

| Chemin | Rôle |
| --- | --- |
| `src/styles/paroi.css` | Jetons de design, typographie, grille, barre supérieure, rail `AUDIT.LOG`, dock flottant, actes 00, 01, 02, 04 et 05, états focus et règles responsive. |
| `src/styles/showcase.css` | Chorégraphie de l'acte 03 (`ToronProductShowcase`) : transition Alabaster -> Nocturnal Ink par `clip-path`, règle cinétique verticale, cadres produit, curseurs fantômes et repli mobile empilé. |
| `public/toron/*.png` | Captures d'écran réelles de l'application Toron (`dashboard-dark`, `dashboard-light`, `ebios-dark`, `referentiels-dark`, `incidents-dark`, `connecteurs-dark`, `risques-dark`, `studio-dark`, `analytique-dark`, `qms-processus-dark`, `trust-center-dark`, `openapi-docs-dark`, `connexion-dark`). |
| `public/hero-architecture.jpg` | Texture source du shader optique de l'acte 00 (`HeroShaderStage`). |

## Stack technique

Versions exactes issues de `package.json` :

- **UI** : `react` `^19.3.1`, `react-dom` `^19.3.1`
- **Build & Dev** : `vite` `^8.4.0`, `@vitejs/plugin-react` `^6.3.0`
- **Langage** : `typescript` `~7.0.2`
- **Mouvement & Scroll** : `gsap` `^3.15.1` (ScrollTrigger), `lenis` `^1.3.30`
- **Rendu 3D / Shaders GLSL** : `three` `^0.187.0`, `@types/three` `^0.187.0`
- **Lint** : `oxlint` `^1.94.0` (configuration dans `.oxlintrc.json`)

## Commandes

Prérequis : Node.js 20+ et npm.

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement Vite (HMR)
npm run dev

# Vérifier le lint (Oxlint)
npm run lint

# Vérifier les types TypeScript et générer le bundle statique dans dist/
npm run build

# Prévisualiser localement le build de production
npm run preview
```

## Déploiement statique

`npm run build` produit un bundle 100 % statique dans `dist/` (aucun backend requis).

### Vercel

- **Framework Preset** : `Vite`
- **Build Command** : `npm run build`
- **Output Directory** : `dist`

### Cloudflare Pages

- **Build command** : `npm run build`
- **Build output directory** : `dist`
- **Variable recommandée** : `NODE_VERSION=22`

### Docker + Nginx

Exemple de `Dockerfile` multi-stage pour servir `dist/` derrière Nginx :

```dockerfile
FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:1.27-alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Caddy

Après avoir exécuté `npm run build` et copié `dist/` sur le serveur (par exemple `/srv/get-toron`) :

```caddy
get-toron.example.com {
  root * /srv/get-toron
  encode zstd gzip
  try_files {path} /index.html
  file_server
}
```

## Synchronisation avec le produit Toron

Cette vitrine reflète uniquement des capacités livrées et vérifiées dans [xoudev/Toron](https://github.com/xoudev/Toron), sans métriques clients inventées ni tarifs fictifs :

- **10 référentiels natifs (468 exigences)** : ISO/IEC 27001:2022, NIS 2 / ReCyF, DORA, SecNumCloud 3.2, RGPD, SOC 2, HDS, ISO 9001, ISO 22301 et ISO 27701.
- **Tori IA locale** : Ollama `qwen2.5:3b` (Llama / Mistral compatibles) + RAG filtré par RBAC et ACL, zéro cloud externe.
- **Document Studio v2** : éditeur A4 unifié, menu Slash `/`, Callouts, approbation documentaire §7.5, exports vectoriels PDF (polices IBM Plex embarquées) et Word `.docx` à parité 1-to-1.
- **Sync CMDB & IaC** : découverte auto d'actifs via GitHub, GitLab, Entra ID, Cloudflare, GLPI / iTop / NetBox / ServiceNow, Docker Compose, Kubernetes, Terraform State et CT logs.
- **Workflows visuels & Ticketing** : chaînes `QUAND -> SI -> ALORS` avec simulation dry-run, sync bidirectionnelle Jira / GitHub Issues / Linear et alertes Slack / Teams / Mattermost.
- **Gouvernance & sécurité opérationnelle** : registre EU AI Act (2024/1689) & ISO/IEC 42001, campagnes UAR scellées SHA-256, scan antivirus ClamAV fail-closed sur les preuves, isolation PostgreSQL RLS stricte (`withTenant`, aucun `BYPASSRLS`) et Pack d'audit ZIP.
- **Jeu de données d'illustration** : le tenant fictif `Meridiane Logistics` provient directement du seed de démonstration du dépôt `xoudev/Toron`.

Lors de chaque évolution majeure de Toron (nouveau module, nouvelle capture Retina dans `public/toron/`, nouvelle capacité de conformité), mettre à jour de manière cohérente `index.html`, `src/App.tsx`, `src/components/AlabasterCurtain.tsx`, `src/components/ToronProductShowcase.tsx`, `src/components/ParoiChrome.tsx` et `src/components/ToronFinaleWebGL.tsx`, puis valider avec `npm run lint` et `npm run build`.
