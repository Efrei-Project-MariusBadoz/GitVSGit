// ========================================================================
// FICHIER : server.ts
// ROLE   : Point d'entree du serveur Express.
//          Configure les middlewares (CORS, JSON) et branche les routes.
// ========================================================================

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { routeCompare } from "./routes/compareRoutes";

// ========================================================================
// CONFIGURATION : Chargement des variables d'environnement depuis .env
// ========================================================================
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// ========================================================================
// MIDDLEWARES : Traitements appliques a chaque requete recue
// ========================================================================

// -- CORS : Autorise le frontend (localhost:5173) a appeler ce serveur --
app.use(cors());

// -- JSON : Permet de lire le corps des requetes POST en JSON --
app.use(express.json());

// ========================================================================
// ROUTES : On branche toutes les routes sous le prefixe /api
// ========================================================================
app.use("/api", routeCompare);

// ========================================================================
// DEMARRAGE : Le serveur commence a ecouter les requetes
// ========================================================================
app.listen(PORT, () => {
  console.log("======== SERVEUR DEMARRE ========");
  console.log(`Le serveur tourne sur http://localhost:${PORT}`);
  console.log("=================================");
});
