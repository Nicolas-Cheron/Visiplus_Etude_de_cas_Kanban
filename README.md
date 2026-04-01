# Visiplus - API Kanban Node.js

## Présentation du projet et contexte

Visiplus est une API backend de type Kanban développée en Node.js/TypeScript.
Le projet répond à un besoin de gestion d'ordres de fabrication (OF) organisés par colonnes, avec authentification JWT et persistance MongoDB.

Objectifs principaux :
- fournir une API REST claire pour les opérations métier (auth, colonnes, OF) ;
- garantir une base de qualité (tests automatisés, build TypeScript, conteneurisation) ;
- intégrer des protections de sécurité applicatives de base.

## Installation et exécution

### Prérequis

- Node.js 20+
- npm 10+
- MongoDB (local, conteneur, ou distant)
- Docker (optionnel, pour exécution conteneurisée)

### Variables d'environnement

Créer un fichier `.env` à la racine :

```env
NODE_ENV=development
PORT=3000
MONGODB_URI=mongodb://localhost:27017/visiplus
JWT_SECRET=your-secret-jwt-key-at-least-32-characters-long
JWT_EXPIRES_IN=7d
CORS_ORIGIN=*
```

### Exécution locale

```bash
npm install
npm run dev
```

Build + exécution production locale :

```bash
npm run build
npm start
```

### Exécution Docker

Build image :

```bash
docker build -t visiplus:prod .
```

Run conteneur app :

```bash
docker run --rm -p 3000:3000 \
	-e NODE_ENV=production \
	-e MONGODB_URI=mongodb://host.docker.internal:27017/visiplus \
	-e JWT_SECRET=your-secret-jwt-key-at-least-32-characters-long \
	visiplus:prod
```

Option app + MongoDB :

```bash
docker compose up --build -d
docker compose down
```

### Vérification rapide

```bash
curl http://localhost:3000/health
```

## Commandes de test

```bash
npm test -- --run
```

Mode watch :

```bash
npm test
```

## Choix techniques

- Runtime : Node.js 20, Express 5
- Langage : TypeScript (ES modules)
- Base de données : MongoDB via Mongoose
- Validation : Zod
- Journalisation : Pino
- Tests : Vitest + Supertest + mongodb-memory-server
- Conteneurisation : Docker multi-stage + Docker Compose

## Mesures de sécurité

- Authentification JWT sur les routes `/api/*` protégées
- Middleware `helmet` activé pour sécuriser les en-têtes HTTP
- Middleware `express-rate-limit` activé pour limiter l'abus API
- Retour `401` sans token sur route protégée (vérifié par test)

Voir les détails dans `NOTE_SECURITE.md`.

## Structure synthétique

```text
src/
	app.ts
	main.ts
	config/
	controllers/
	middlewares/
	models/
	routes/
	tests/
```

## Auteurs

- Nicolas (projet EDC3)

## Version

- Version applicative : 1.0.0
- Dernière mise à jour du README : 2026-04-01