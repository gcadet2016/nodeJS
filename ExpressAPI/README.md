# API Express MySQL

## Installation

Dézipper le fichier NodeJs_express_API.zip sur un serveur NodeJs.  
Un dossier ExpressAPI est créé et contient l'ensemble du projet.

Dans le dossier du projet, installez les dépendances :  

```
bash:
npm install express body-parser cors mysql2
```
## Configuration SQL

Créer une base de données "NodeJs" dans le serveur MySQL.  
Utilisez le script SQL `sql/films.sql` pour créer la table `films`:

```
bash:
mysql -u root -p nodeJs < sql/films.sql
```

Créer et configurer le compte de service utilisé par NodeJs pour accéder à la base de données.
Avant de lancer le script, éditer le script et modifier le mot de passe du compte user qui sera créé par le script.  
Note: ce mot de passe sera aussi configuré dans le fichier config.js.  

> **_Remarque:_** il n'est pas recommandé de mettre des mots de passe dans le code source. Une bonne pratique consiste à configurer ce mot de passe dans une variable d'environnement ou un gestionnaire de mot de passe (vault).
```
bash:
mysql -u root -p nodeJs < sql/user.sql
```
## Configuration

Le fichier `config.js` à la racine du projet contient les paramètres de connexion MySQL :

```js
module.exports = {
  host: 'localhost',
  user: 'nodeusr',
  password: 'mot de passe',
  database: 'nodeJs'
};
```
Mettre à jour ce fichier avant de lancer l'API.


## Lancement

Démarrez le serveur avec la commande bash :

```bash
node index.js
```

Le serveur écoute sur le port 3000 par défaut.

## Utilisation

### Ajouter un film

POST `http://localhost:3000/api/data`

Body JSON :
```json
{
  "titre": "Mon film",
  "annee": 1989,
  "realisateur": "gcadet"
}
```

### Enumérer tous les films

GET `http://localhost:3000/api/data`

Réponse : liste json de tous les films.  
Exemple de body json de la réponse:
```json
[
    {
        "id": 2,
        "nom": "Second film",
        "annee": 1989,
        "realisateur": "gcadet again"
    }
]
```

### Modifier un film

PUT `http://localhost:3000/api/data/<id>`  
Remplacer \<id> par l'id du film à modifier dans la base de données.  
Le Body json contient le nouvel enregistrement à écrire dans la base de données :
```json
{
  "titre": "Nouveau nom",
  "annee": 1989,
  "realisateur": "gcadet"
}
```
Réponse : message de confirmation ou message d'erreur



### Supprimer un film

DELETE `http://localhost:3000/api/data/<id>`  
Remplacer \<id> par l'id du film à supprimer dans la base de données.

Réponse : message de confirmation ou message d'erreur

## Tests avec Postman

Le fichier ./Postman/NodeJs API.postman_collection.json est un export d'une collection de requêtes créées dans Postman.

Importer ce fichier à l'aide du bouton "Import" accessible en haut à gauche de l'interface Postman.


![regexample](./img/Import_Postman.png)

Requêtes importées:

![regexample](./img/Requests_Postman.png)


Exemple de test:

![regexample](./img/Exemple_Postman.png)

## Troubleshooting

Pour toute question ou problème, consulter les logs générés par NodeJs dans la console pour voir les détails des erreurs et assurez-vous que MySQL est bien démarré, bien configuré et accessible.


