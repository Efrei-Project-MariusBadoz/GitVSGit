// ========================================================================
// FICHIER : compareRoutes.ts
// ROLE   : Definit les routes de l'API GitVsGit.
//          POST /api/compare -> Lance la comparaison de deux depots
//          GET  /api/history -> Renvoie l'historique des duels
// ========================================================================

import { Router, Request, Response } from "express";
import { recupererDonneesDepot, recupererDonneesUtilisateur } from "../services/githubDataService";
import { lireHistorique, ajouterDuel, supprimerDuel, EntreeHistorique } from "../services/historyService";

export const routeCompare = Router();

// ========================================================================
// ROUTE : POST /api/compare
// ENTREE  : { "repo1": "facebook/react", "repo2": "vuejs/core" }
// SORTIE  : { "depot1": {...}, "depot2": {...} }
// ========================================================================
routeCompare.post("/compare", async (req: Request, res: Response) => {
  try {
    const { repo1, repo2 } = req.body;

    if (!repo1 || !repo2) {
      res.status(400).json({ erreur: "Deux depots sont necessaires (ex: facebook/react)." });
      return;
    }

    // -- Nettoyage : on retire les espaces et les URLs GitHub si l'utilisateur en a mis --
    const nomRepo1 = repo1.trim().replace("https://github.com/", "");
    const nomRepo2 = repo2.trim().replace("https://github.com/", "");

    console.log("======== NOUVELLE COMPARAISON ========");
    console.log(`Depot 1 : ${nomRepo1}`);
    console.log(`Depot 2 : ${nomRepo2}`);

    // -- Recuperation des deux depots EN MEME TEMPS (plus rapide) --
    const [depot1, depot2] = await Promise.all([
      recupererDonneesDepot(nomRepo1),
      recupererDonneesDepot(nomRepo2),
    ]);

    // -- Determine le "gagnant" en nombre d'etoiles pour l'historique --
    const gagnant = depot1.etoiles >= depot2.etoiles ? depot1.nom : depot2.nom;

    // -- Sauvegarde dans l'historique local --
    const entreeHistorique: EntreeHistorique = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString("fr-FR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
      repo1: nomRepo1,
      repo2: nomRepo2,
      gagnantEtoiles: gagnant,
    };
    ajouterDuel(entreeHistorique);

    // -- Reponse au frontend --
    console.log("======== COMPARAISON TERMINEE ========");
    res.json({ depot1, depot2 });

  } catch (erreur) {
    console.error("======== ERREUR SERVEUR ========", erreur);
    const messageErreur = erreur instanceof Error ? erreur.message : "Erreur inconnue.";
    res.status(500).json({ erreur: messageErreur });
  }
});

// ========================================================================
// ROUTE : POST /api/compare-users
// ENTREE  : { "user1": "torvalds", "user2": "danabramov" }
// SORTIE  : { "utilisateur1": {...}, "utilisateur2": {...} }
// ========================================================================
routeCompare.post("/compare-users", async (req: Request, res: Response) => {
  try {
    const { user1, user2 } = req.body;

    if (!user1 || !user2) {
      res.status(400).json({ erreur: "Deux noms d'utilisateurs sont necessaires." });
      return;
    }

    const nomUser1 = user1.trim();
    const nomUser2 = user2.trim();

    console.log("======== NOUVELLE COMPARAISON UTILISATEURS ========");
    console.log(`User 1 : ${nomUser1}`);
    console.log(`User 2 : ${nomUser2}`);

    const [utilisateur1, utilisateur2] = await Promise.all([
      recupererDonneesUtilisateur(nomUser1),
      recupererDonneesUtilisateur(nomUser2),
    ]);

    // -- Calcul gagnant (en followers pour l'historique) --
    // Dans ce mode, on peut aussi l'ajouter à l'historique. Pour differencier
    // on va stocker ces id speciaux "@user" dans repo1 et repo2
    const gagnant = utilisateur1.followers >= utilisateur2.followers ? utilisateur1.login : utilisateur2.login;

    const entreeHistorique: EntreeHistorique = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString("fr-FR", {
        day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit"
      }),
      repo1: `@${utilisateur1.login}`,
      repo2: `@${utilisateur2.login}`,
      gagnantEtoiles: gagnant, // On re-utilise la structure existante en disant que les followers = la metrique
    };
    ajouterDuel(entreeHistorique);

    res.json({ utilisateur1, utilisateur2 });

  } catch (erreur) {
    console.error("======== ERREUR SERVEUR ========", erreur);
    const messageErreur = erreur instanceof Error ? erreur.message : "Erreur inconnue.";
    res.status(500).json({ erreur: messageErreur });
  }
});

// ========================================================================
// ROUTE : GET /api/history
// SORTIE : La liste de tous les duels passes
// ========================================================================
routeCompare.get("/history", (_req: Request, res: Response) => {
  const historique = lireHistorique();
  res.json({ historique });
});

// ========================================================================
// ROUTE : DELETE /api/history/:id
// SORTIE : Confirmation de suppression
// ========================================================================
routeCompare.delete("/history/:id", (req: Request, res: Response) => {
  const idStr = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  
  if (!idStr) {
      res.status(400).json({ erreur: "ID manquant." });
      return;
  }
  
  supprimerDuel(idStr);
  res.json({ message: `Duel ${idStr} supprime avec succes.` });
});

