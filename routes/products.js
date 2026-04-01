// Routeur express pour les produits
const express = require('express');
// Cree un routeur separe pour regrouper les endpoints /products
const router = express.Router();
// Importe la connexion MySQL
const db = require('../config/db');

// Recupere tous les produits de la base de donnees
router.get('/', (req, res) => {
  db.query('SELECT * FROM products', (err, results) => {
    if (err) {
      console.error('Erreur lors de la recuperation des produits :', err);
      return res.status(500).json({
        message: 'Erreur serveur lors de la recuperation des produits'
      });
    }

    res.status(200).json(results);
  });
});

// Ajoute un nouveau produit dans la base de donnees
router.post('/', (req, res) => {
  // Les donnees envoyees par le client se trouvent dans req.body
  const nouveauProduit = req.body;

  // Refuse la requete si aucun produit n'a ete envoye
  if (!nouveauProduit || Object.keys(nouveauProduit).length === 0) {
    return res.status(400).json({
      message: 'Le corps de la requete doit contenir les donnees du produit'
    });
  }

  // Insere directement les champs recus dans la table products
  db.query('INSERT INTO products SET ?', nouveauProduit, (err, result) => {
    if (err) {
      console.error("Erreur lors de l'ajout du produit :", err);
      return res.status(500).json({
        message: "Erreur serveur lors de l'ajout du produit"
      });
    }

    db.query(
      'SELECT * FROM products WHERE id = ?',
      [result.insertId],
      (selectErr, results) => {
        // Si la relecture echoue, on retourne au moins l'identifiant cree
        if (selectErr) {
          console.error('Erreur lors de la recuperation du produit cree :', selectErr);
          return res.status(201).json({
            message: 'Produit ajoute avec succes',
            id: result.insertId
          });
        }

        // Retourne le produit cree au client avec le code 201 Created
        return res.status(201).json({
          message: 'Produit ajoute avec succes',
          produit: results[0]
        });
      }
    );
  });
});

module.exports = router;
