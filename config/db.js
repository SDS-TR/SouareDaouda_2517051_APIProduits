// 1.	Importe le module mysql2 
const mysql = require("mysql2");
// 2.	Crée une connexion à la base client_db 
const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "souare_daouda_product_db"
});
// 3.	Affiche un message en cas de succès ou d’erreur 
connection.connect((err) => {
  if (err) {
    console.error("Erreur de connexion à la base de données : ", err);
    return;
  }
  console.log("Connexion réussie à la base de données");
});
// 4.	Exporte la connexion 
module.exports = connection;
