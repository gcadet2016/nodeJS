const mysql = require('mysql2');
const configSQL = require('./config.js');

// Classe pour gérer la connexion MySQL
class sqlDb {
  constructor() {
    this.config = {
      host: configSQL.host,
      user: configSQL.user,
      password: configSQL.password,
      database: configSQL.database
    };
  }

  connect() {
    this.connection = mysql.createConnection(this.config);
    this.connection.connect((err) => {
      if (err) {
        console.error('Erreur de connexion MySQL:', err);
      } else {
        console.log('Connecté à MySQL');
      }
    });
  }

  disconnect() {
    this.connection.end((err) => {
      if (err) {
        console.error('Erreur lors de la déconnexion:', err);
      } else {
        console.log('Déconnecté de MySQL');
      }
    });
  }
}

module.exports = sqlDb;