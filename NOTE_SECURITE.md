# Note de sécurité

## Objectif

Ce document résume les principaux risques techniques identifiés sur l'API Visiplus, les protections mises en place, et les limites restantes.

## 1. Risques techniques identifiés

### Risque 1 : Accès non autorisé aux routes métier

Sans contrôle d'authentification strict, un utilisateur non authentifié pourrait lire ou modifier des ressources applicatives (`/api/columns`, `/api/ofs`).

### Risque 2 : Abus d'API / déni de service applicatif

Un client peut surcharger l'application avec un volume élevé de requêtes (brute force, flood), entraînant une dégradation de performance ou une indisponibilité partielle.

## 2. Mesures implémentées

### Authentification JWT (protection des routes)

- Middleware : `authenticate` dans `src/middlewares/auth.middleware.ts`.
- Activation : `app.use('/api', authenticate, routes)` dans `src/app.ts`.
- Comportement : retour `401` si le header `Authorization: Bearer <token>` est absent ou invalide.

### Helmet (durcissement des en-têtes HTTP)

- Middleware : `helmet()`.
- Activation : `app.use(helmet())` dans `src/app.ts`.
- Bénéfices : réduction de l'exposition aux attaques web courantes (clickjacking, mauvaise gestion des contenus, exposition d'en-têtes sensibles).

### Rate limiting (anti-abus)

- Middleware : `createApiLimiter()` dans `src/middlewares/security.middleware.ts`.
- Activation : `app.use(createApiLimiter())` dans `src/app.ts`.
- Politique : 100 requêtes / 15 minutes, avec réponse `429` en cas de dépassement.

## 3. Vérification effectuée

Contrôle d'une route protégée sans authentification :

- Commande :

```bash
npm test -- --run src/tests/app.test.ts -t "should reject requests without Authorization header"
```

- Résultat : test OK, code `401` renvoyé sur `GET /api/columns` sans token.

## 4. Limites et points d'attention

- `helmet` et `rate-limit` réduisent la surface d'attaque mais ne remplacent pas un WAF, une supervision active et une politique IAM complète.
- Le rate limit actuel est global par chemin et IP, un stockage distribué (Redis) est recommandé en cas de déploiement multi-instance.
- La validation des entrées est en place (Zod) mais les règles métier de sécurité doivent continuer à être enrichies (quotas par utilisateur, audit trail, détection d'anomalies).
- Les secrets (`JWT_SECRET`, URI DB) doivent rester hors dépôt et être gérés via variables d'environnement/coffre de secrets CI/CD.