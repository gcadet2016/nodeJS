const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const app = express();
const port = 3000;
const sqlDb = require('./sqlDB');

// Middleware
app.use(bodyParser.json());
app.use(cors());

// Read API
// Récupère tous les films de la base MySQL
// url: http://localhost:3000/api/data
// méthode: GET
// body: none
app.get('/api/data', (req, res) => {
    // Connect to SQL and fetch data
    var db = new sqlDb();
    db.connect();

    db.connection.query('SELECT * FROM films', (err, results) => {
        if (err) {
            console.error('Error fetching data from MySQL:', err);
            return res.status(500).json({ error: 'Database query error' });
        }
        res.json(results);
    });
    db.disconnect();
});

// Create API
// Crée un nouveau film dans la base MySQL
// url: http://localhost:3000/api/data
// méthode: POST
// body: { "titre": "Titre du film", "annee": 2023, "realisateur": "Nom du réalisateur" }
// L'id est auto-généré par la base de données
app.post('/api/data', (req, res) => {
    const { titre, annee, realisateur } = req.body;
    // Insérer les données dans la table films
    var db = new sqlDb();
    db.connect();
    db.connection.query(
        'INSERT INTO films (nom, annee, realisateur) VALUES (?, ?, ?)',
        [titre, annee, realisateur],
        (err, result) => {
            if (err) {
                console.error('Error inserting data into MySQL:', err);
                return res.status(500).json({ error: 'Database insert error' });
            }
            res.status(201).json({ message: 'Film créé', id: result.insertId });
        }
    );
    db.disconnect(); 
});

// Update API
// Met à jour un film par ID dans la base MySQL
// url: http://localhost:3000/api/data/<id>
// méthode: PUT
// body: { "titre": "Nouveau Titre", "annee": 2023, "realisateur": "Nom du réalisateur" }
app.put('/api/data/:id', (req, res) => {
    const { id } = req.params;
    const { titre, annee, realisateur } = req.body;
    // Mettre à jour les données dans la table films
    var db = new sqlDb();
    db.connect();
    db.connection.query(
        'UPDATE films SET nom = ?, annee = ?, realisateur = ? WHERE id = ?',
        [titre, annee, realisateur, id],
        (err, result) => {
            if (err) {
                console.error('Error updating data in MySQL:', err);
                return res.status(500).json({ error: 'Database update error' });
            }
            if (result.affectedRows === 0) {
                return res.status(404).json({ message: 'Film non trouvé' });
            }
            res.json({ message: 'Film mis à jour' });
        }
    );
    db.disconnect(); 
});

// Delete API
// Supprime un film par ID dans la base MySQL
// url: http://localhost:3000/api/data/<id>
// méthode: DELETE
// body: none
app.delete('/api/data/:id', (req, res) => {
    const { id } = req.params;
    // Supprimer les données de la table films
    var db = new sqlDb();
    db.connect();
    db.connection.query(
        'DELETE FROM films WHERE id = ?',
        [id],
        (err, result) => {
            if (err) {
                console.error('Error deleting data from MySQL:', err);
                return res.status(500).json({ error: 'Database delete error' });
            }
            if (result.affectedRows === 0) {
                return res.status(404).json({ message: 'Film non trouvé' });
            }
            res.json({ message: 'Film supprimé' });
        }
    );
    db.disconnect(); 
});

// Start server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
}); 
