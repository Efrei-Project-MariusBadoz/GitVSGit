// ========================================================================
// FICHIER : App.tsx
// ROLE   : Composant principal. Gere les etats (chargement, erreur, resultats)
//          et orchestre l'affichage du formulaire, du dashboard et de l'historique.
// ========================================================================

import { useState } from "react";
import CompareForm from "./components/CompareForm";
import Dashboard from "./components/Dashboard";
import HistoryPanel from "./components/HistoryPanel";

// ========================================================================
// TYPES : La forme des donnees recues du backend
// ========================================================================
interface DonneesDepot {
  nom: string;
  description: string;
  lien: string;
  etoiles: number;
  forks: number;
  langage: string;
  dateCreation: string;
  nbContributeurs: number;
  commitsParSemaine: number[];
  tempsOuvertureIssues: number;
}

interface UserData {
  login: string;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
}

interface ResultatComparaison {
  depot1?: DonneesDepot;
  depot2?: DonneesDepot;
  utilisateur1?: UserData;
  utilisateur2?: UserData;
  mode: "repos" | "users";
}

// ========================================================================
// COMPOSANT : App
// ========================================================================
function App() {
  const [resultats, setResultats] = useState<ResultatComparaison | null>(null);
  const [enChargement, setEnChargement] = useState(false);
  const [erreur, setErreur] = useState("");
  const [cleHistorique, setCleHistorique] = useState(0);

  // ========================================================================
  // FONCTION : lancerComparaison
  // ROLE     : Appeler le backend et stocker les resultats (repos ou users)
  // ========================================================================
  const lancerComparaison = async (entite1: string, entite2: string, modeChoisi: "repos" | "users") => {
    setEnChargement(true);
    setErreur("");
    setResultats(null);

    try {
      const isRepos = modeChoisi === "repos";
      const url = isRepos ? "http://localhost:3001/api/compare" : "http://localhost:3001/api/compare-users";
      const bodyParams = isRepos 
          ? { repo1: entite1, repo2: entite2 } 
          : { user1: entite1, user2: entite2 };

      const reponse = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bodyParams),
      });

      const donnees = await reponse.json();

      if (!reponse.ok) {
        throw new Error(donnees.erreur || "Erreur lors de la comparaison.");
      }

      setResultats({ ...donnees, mode: modeChoisi });
      // -- Force le rechargement de l'historique apres chaque nouveau duel --
      setCleHistorique((k) => k + 1);

    } catch (err) {
      setErreur(err instanceof Error ? err.message : "Erreur inattendue.");
    } finally {
      setEnChargement(false);
    }
  };

  return (
    <div className="app-container">
      {/* -- En-tete -- */}
      <header className="app-header">
        <h1>GitVsGit</h1>
        <p className="app-subtitle">Comparez deux depots GitHub en profondeur.</p>
      </header>

      {/* -- Formulaire de comparaison -- */}
      <CompareForm onComparer={lancerComparaison} enChargement={enChargement} />

      {/* -- Message d'erreur -- */}
      {erreur && <div className="message-erreur">{erreur}</div>}

      {/* -- Indicateur de chargement -- */}
      {enChargement && (
        <div className="chargement">
          <div className="spinner"></div>
          <p>Recuperation des donnees GitHub en cours...</p>
        </div>
      )}

      {/* -- Dashboard de resultats -- */}
      {resultats && resultats.mode === "repos" && resultats.depot1 && resultats.depot2 && (
        <Dashboard depot1={resultats.depot1} depot2={resultats.depot2} mode="repos" />
      )}
      
      {resultats && resultats.mode === "users" && resultats.utilisateur1 && resultats.utilisateur2 && (
        <Dashboard user1={resultats.utilisateur1} user2={resultats.utilisateur2} mode="users" />
      )}

      {/* -- Historique des duels -- */}
      <HistoryPanel
        key={cleHistorique}
        onRejouer={(e1, e2) => {
           // Determine automatique si ce sont des users ("@id")
           const isUser = e1.startsWith("@");
           const cleanE1 = isUser ? e1.substring(1) : e1;
           const cleanE2 = isUser ? e2.substring(1) : e2;
           lancerComparaison(cleanE1, cleanE2, isUser ? "users" : "repos");
        }}
        onModifierHistorique={() => setCleHistorique((k) => k + 1)}
      />
    </div>
  );
}

export default App;
