// Importe Express
const express = require('express');
// Cree une application Express
const app = express();
// Definit le port d'ecoute
const PORT = 5000;

// Transforme automatiquement le corps JSON des requetes en objet JavaScript
app.use(express.json());

// Route de base pour verifier rapidement que l'API repond
app.get('/', (req, res) => {
  res.send("Bienvenue sur l'API Produits");
});

// Importe le fichier qui contient toutes les routes liees aux produits
const productRoutes = require('./routes/products');

// Toutes les routes definies dans products.js commenceront par /products
app.use('/products', productRoutes);

// Lance le serveur HTTP sur le port configure
app.listen(PORT, () => {
  console.log(`Serveur demarre sur le port ${PORT}`);
});
