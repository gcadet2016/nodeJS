# Evaluation ESECAD - Phase 5

## Construction de l'environnement de dev
Cet exemple a été testé sous WSL

1- Lancer vsCode  
2- Se connecter à WSL  
3- Ouvrir le dossier du projet dans WSL

4- Ouvrir un terminal bash et executer les commandes

```bash
    npm init -y
    npm install stripe --save
    npm install express
```
Résultat:  
Création des fichiers package.json, package-lock.json.  
Création du dossier node_modules

## Configuration
Pour utiliser stripe, il faut des clés.  
Configuration des clés dans le code:

- Fichier stripe.js: configurer la clé publique.
```python
const stripe = Stripe("pk_test_51N7j_REDACTED_9H0I");
```
- Sur le serveur qui execute server.js (NodeJs), configurer la clé privée dans une variable d'environnement:
```bash
    export STRIPE_SECRET_KEY=sk_live_51RLjY_REDACTED
```
Note: cette configuration de la variable d'environnement n'est pas persistente. Cette commande export n'est utilisée que pour les tests.

## Test

Démarrage de nodeJs dans la console bash
```
    node server.js
```

Url de test: http://localhost:3000


Pour un test end-to-end il faut impérativement HTTPS sinon le paiement est refusé par Stripe.

Copie d'écran  
![Copie d'écran](img/ScreenShot.png)