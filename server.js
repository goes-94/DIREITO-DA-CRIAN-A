// Backend fictício em Node.js + MongoDB
const express = require("express");
const mongoose = require("mongoose");
const Caso = require("./models/Caso");

const app = express();
app.use(express.json());

// Conexão fictícia
mongoose.connect("mongodb://localhost:27017/conselho", { useNewUrlParser: true });

// Registrar novo caso
app.post("/casos", async (req, res) => {
  const novoCaso = new Caso(req.body);
  await novoCaso.save();
  res.json({ mensagem: "Caso registrado com sucesso!", caso: novoCaso });
});

// Listar casos
app.get("/casos", async (req, res) => {
  const casos = await Caso.find();
  res.json(casos);
});

// Atualizar status
app.put("/casos/:id", async (req, res) => {
  const caso = await Caso.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
  res.json({ mensagem: "Status atualizado!", caso });
});

app.listen(3000, () => console.log("Servidor fictício rodando na porta 3000"));