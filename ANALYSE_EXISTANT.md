# ANALYSE_EXISTANT

## 1) Structure actuelle du projet
Application backend Node.js TypeScript de type API REST Kanban.

- Entrée et serveur: src/main.ts, src/server.ts, src/app.ts
- Configuration: src/config/env.ts (validation env), src/config/db.ts (MongoDB), src/config/logger.ts (Pino)
- Domaine: src/models/User.ts, src/models/Column.ts, src/models/OF.ts
- Exposition API: src/routes/index.ts + routes auth/columns/ofs
- Logique HTTP: src/controllers/*.controller.ts
- Middlewares: auth JWT, validation Zod, gestion d'erreurs
- Tests: dossier tests/ avec Vitest + Supertest + MongoDB Memory Server

## 2) Dépendances principales identifiées
- Framework/API: express, cors, helmet, express-rate-limit
- Données: mongoose
- Authentification: jsonwebtoken, bcryptjs
- Validation: zod
- Configuration: dotenv
- Logging: pino, pino-pretty
- Tests: vitest, supertest, mongodb-memory-server

## 3) Variables d’environnement utilisées
Variables lues/validées dans src/config/env.ts :
- NODE_ENV (development|production|test, défaut development)
- PORT (défaut 3000)
- MONGODB_URI (obligatoire, URL)
- JWT_SECRET (obligatoire, min 32 caractères)
- JWT_EXPIRES_IN (défaut 7d)
- CORS_ORIGIN (défaut *)

## 4) Exécution locale demandée
Commandes exécutées:
- npm install: OK
- npm run dev: KO sans .env (MONGODB_URI et JWT_SECRET manquants)
- npm test: KO dans l’état actuel

Constats de test:
- Échec immédiat car src/config/env.ts fait process.exit(1) si variables absentes
- Le fichier tests/columns.test.ts ne contient pas de suite de tests réelle
- Le script test lance Vitest en mode interactif (watch/DEV)

## 5) Risques / anomalies constatés
- Blocage au démarrage sans fichier .env correctement renseigné
- Couverture de tests incomplète (tests/columns.test.ts vide)
- Fragilité des tests: dépendance forte à la config runtime globale
- Sécurité dépendances: npm audit remonte 8 vulnérabilités (3 modérées, 5 élevées)

## 6) Priorités avant mise en production
1. Fournir un .env de référence et sécuriser les secrets (JWT_SECRET fort).
2. Corriger la stratégie de config pour les tests (éviter process.exit côté import, adapter NODE_ENV=test).
3. Implémenter les tests manquants (au minimum columns.test.ts) et exécuter en mode non-watch en CI.
4. Traiter les vulnérabilités npm (audit, montée de versions ciblée, re-tests).
5. Vérifier la configuration CORS (éviter "*" en production) et valider les limites de rate limiting.
