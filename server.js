const express = require('express');
const app = express();

// Rota principal
app.get("/", (req, res) => {
  res.send("BOYCETA está online!");
});

// Porta 3000 para Replit
app.listen(3000, () => console.log("Servidor rodando na porta 3000"));
