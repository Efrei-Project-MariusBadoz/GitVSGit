// ========================================================================
// FICHIER : historyService.ts
// ROLE   : Gerer l'historique des duels dans un fichier JSON local.
//          Les duels sont stockes dans l'ordre chronologique inverse
//          (le plus recent en premier) - c'est le principe FIFO.
// ========================================================================

import * as fs from "fs";
import * as path from "path";

// ========================================================================
// CONSTANTE : Chemin vers le fichier d'historique
// ========================================================================
const CHEMIN_HISTORIQUE = path.join(__dirname, "../../data/history.json");

// ========================================================================
// TYPE : La forme d'un duel sauvegarde dans l'historique
// ========================================================================
export interface EntreeHistorique {
  id: string;               // identifiant unique (timestamp)
  date: string;             // date lisible par un humain
  repo1: string;            // ex: "facebook/react"
  repo2: string;            // ex: "vuejs/core"
  gagnantEtoiles: string;   // quel depot a le plus d'etoiles
}

// ========================================================================
// FONCTION : lireHistorique
// SORTIE   : La liste complete des duels passes (tableau vide si aucun)
// ========================================================================
export function lireHistorique(): EntreeHistorique[] {
  try {
    if (!fs.existsSync(CHEMIN_HISTORIQUE)) {
      return [];
    }
    const contenu = fs.readFileSync(CHEMIN_HISTORIQUE, "utf-8");
    return JSON.parse(contenu);
  } catch (erreur) {
    console.error("======== ERREUR LECTURE HISTORIQUE ========", erreur);
    return [];
  }
}

// ========================================================================
// FONCTION : ajouterDuel
// ENTREE   : Un objet EntreeHistorique representant le duel qui vient d'etre fait
// ROLE     : Ajoute le duel EN TETE de liste (le plus recent en premier)
// ========================================================================
export function ajouterDuel(duel: EntreeHistorique): void {
  try {
    const historique = lireHistorique();

    // -- On ajoute le nouveau duel au debut du tableau --
    historique.unshift(duel);

    // -- On s'assure que le dossier data/ existe --
    const dossierData = path.dirname(CHEMIN_HISTORIQUE);
    if (!fs.existsSync(dossierData)) {
      fs.mkdirSync(dossierData, { recursive: true });
    }

    // -- Sauvegarde dans le fichier JSON --
    fs.writeFileSync(CHEMIN_HISTORIQUE, JSON.stringify(historique, null, 2), "utf-8");
    console.log(`======== HISTORIQUE : ${historique.length} duel(s) enregistre(s) ========`);
  } catch (erreur) {
    console.error("======== ERREUR ECRITURE HISTORIQUE ========", erreur);
  }
}

// ========================================================================
// FONCTION : supprimerDuel
// ENTREE   : L'ID (timestamp) du duel a supprimer
// ROLE     : Retire le duel de l'historique local
// ========================================================================
export function supprimerDuel(id: string): void {
  try {
    const historique = lireHistorique();
    const nouvelHistorique = historique.filter(duel => duel.id !== id);
    
    fs.writeFileSync(CHEMIN_HISTORIQUE, JSON.stringify(nouvelHistorique, null, 2), "utf-8");
    console.log(`======== HISTORIQUE : Duel ${id} supprime ========`);
  } catch (erreur) {
    console.error("======== ERREUR SUPPRESSION HISTORIQUE ========", erreur);
  }
}
