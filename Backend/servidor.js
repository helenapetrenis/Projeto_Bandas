import express from "express";
import { fileURLToPath } from "node:url";
import { manipulador_leads, manipuladorConvite } from "./BD/manipulador.js";

export const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const pasta_front = fileURLToPath(new URL("../frontend/", import.meta.url));
app.use(express.static(pasta_front));

// 1 - Página Inicial
app.get("/", (req, res) => {
  res.redirect("/pages/landing-page.html");
});

// 2 - Cadastrar Lead (Corrigido)
app.post("/", async (req, res) => {
  try {
    const lead = await manipulador_leads(req.body);
    res.status(201).json({ mensagem: "Convite enviado com sucesso ;)", lead });
  } catch (error) {
    res.status(400).json({ erro: error.message });
    console.log("erro", error);
  }
});

// 3 - Post do formulário de eventos
app.post("/eventos", async (req, res) => {
  try {
    const novoEvento = await manipuladorConvite(req.body);
    res.status(201).json({ mensagem: "Solicitação de evento realizado com sucesso ;)", novoEvento });
  } catch (error) {
    res.status(400).json({ erro: error.message });
    console.log("erro", error);
  }
});

app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});
