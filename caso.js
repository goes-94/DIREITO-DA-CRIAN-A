// Modelo fictício de Caso no Conselho Tutelar
const mongoose = require("mongoose");

const CasoSchema = new mongoose.Schema({
  nome: String,
  idade: Number,
  descricao: String,
  status: { type: String, default: "Em análise" },
  dataRegistro: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Caso", CasoSchema);