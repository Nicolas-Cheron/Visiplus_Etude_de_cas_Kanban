# Stratégie CI/CD

## Objectifs de la CI/CD

La stratégie CI/CD de Visiplus vise trois résultats concrets :

- Automatisation : exécuter automatiquement les contrôles à chaque changement de code.
- Fiabilité : détecter tôt les régressions pour éviter les incidents en production.
- Qualité : imposer des standards constants sur les tests, le build et les artefacts livrés.

## Déclencheurs du pipeline

Le pipeline est déclenché dans les cas suivants :

- Push : vérification continue sur les branches actives.
- Pull request : validation avant fusion vers la branche principale.
- Release : exécution du flux de livraison pour préparer et déployer une version.

## Étapes principales du pipeline

1. Installation
Restauration des dépendances avec verrouillage de version pour garantir la reproductibilité.

2. Test
Exécution des tests automatisés avec échec bloquant en cas de test rouge.

3. Build
Compilation de l'application et génération de l'artefact de livraison.

4. Déploiement
Publication de l'image/artefact puis déploiement vers l'environnement cible (staging ou production).

## Extrait YAML simplifié (GitHub Actions)

```yaml
name: ci
on: [push, pull_request, release]
jobs:
  app:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20 }
      - run: npm ci
      - run: npm test -- --run
      - run: npm run build
      - if: github.event_name == 'release'
        run: docker build -t visiplus:prod .
```

## Gestion des secrets

- Les secrets ne doivent jamais être stockés dans le code source ni dans les fichiers versionnés.
- Les variables sensibles (JWT_SECRET, URI base de données, clés cloud) sont gérées via le coffre de secrets de la plateforme CI/CD.
- Les environnements sont séparés (dev, staging, prod) avec des secrets dédiés et des droits d'accès minimaux.
- Rotation périodique des secrets et traçabilité des accès recommandées.

## Validations avant mise en production

- Pull request approuvée (revue de code obligatoire).
- Pipeline vert sur tests et build.
- Vérification de sécurité minimale : dépendances et configuration.
- Déploiement d'abord en staging puis promotion en production après validation fonctionnelle.
- Possibilité de rollback rapide vers la version précédente en cas d'incident.