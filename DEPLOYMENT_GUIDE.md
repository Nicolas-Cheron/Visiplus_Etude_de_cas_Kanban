# Guide de déploiement

## 1. Prérequis techniques

- Node.js 20.x (recommandé)
- npm 10+
- Docker Desktop (ou moteur Docker compatible)
- Docker Compose v2 (commande `docker compose`)
- Accès à une base MongoDB (locale, conteneur ou service distant)

## 2. Variables d'environnement

Créer un fichier `.env` à la racine du projet avec les variables suivantes :

```env
NODE_ENV=development
PORT=3000
MONGODB_URI=mongodb://localhost:27017/visiplus
JWT_SECRET=your-super-secret-jwt-key-at-least-32-characters-long
JWT_EXPIRES_IN=7d
CORS_ORIGIN=*
```

Notes :
- `JWT_SECRET` doit contenir au moins 32 caractères.
- En production, utiliser `NODE_ENV=production`.

## 3. Installation et exécution en local

### 3.1 Installation

```bash
npm install
```

### 3.2 Build et démarrage

```bash
npm run build
npm start
```

### 3.3 Développement (hot reload)

```bash
npm run dev
```

### 3.4 Vérification de santé

```bash
curl http://localhost:3000/health
```

Réponse attendue :

```json
{
  "status": "ok",
  "timestamp": "..."
}
```

## 4. Exécution avec Docker

### 4.1 Build de l'image

```bash
docker build -t visiplus:prod .
```

### 4.2 Lancement du conteneur applicatif

```bash
docker run --rm -p 3000:3000 \
  -e NODE_ENV=production \
  -e MONGODB_URI=mongodb://host.docker.internal:27017/visiplus \
  -e JWT_SECRET=your-super-secret-jwt-key-at-least-32-characters-long \
  -e JWT_EXPIRES_IN=7d \
  -e CORS_ORIGIN=* \
  visiplus:prod
```

### 4.3 Option Docker Compose (app + MongoDB)

```bash
docker compose up --build -d
```

Arrêt :

```bash
docker compose down
```

## 5. Commandes de test

```bash
npm test -- --run
```

Optionnel (watch) :

```bash
npm test
```

## 6. Procédure de mise à jour simple

### 6.1 Mise à jour locale

1. Récupérer les changements de code.
2. Mettre à jour les dépendances :

```bash
npm install
```

3. Lancer les tests :

```bash
npm test -- --run
```

4. Rebuilder et redémarrer :

```bash
npm run build
npm start
```

### 6.2 Mise à jour Docker

1. Rebuild de l'image :

```bash
docker build -t visiplus:prod .
```

2. Redémarrer le service :

```bash
docker compose down
docker compose up --build -d
```

3. Vérifier l'application :

```bash
curl http://localhost:3000/health
```

## 7. Bonnes pratiques production

- Ne jamais committer le fichier `.env`.
- Gérer les secrets via le système de secrets CI/CD.
- Exécuter les tests avant chaque livraison.
- Conserver un tag d'image précédent pour rollback rapide.
