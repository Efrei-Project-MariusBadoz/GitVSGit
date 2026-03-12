// ========================================================================
// FICHIER : Dashboard.tsx
// ROLE   : Tableau de bord principal de la comparaison.
//          Assemble toutes les cartes et les graphiques cote a cote.
// ========================================================================

import RepoInfoCard from "./RepoInfoCard";
import UserInfoCard from "./UserInfoCard";
import CommitsChart from "./CommitsChart";
import IssuesStat from "./IssuesStat";

// ========================================================================
// TYPE : Les donnees d'un depot recues du backend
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

interface PropsDashboard {
  depot1?: DonneesDepot;
  depot2?: DonneesDepot;
  user1?: UserData;
  user2?: UserData;
  mode?: "repos" | "users";
}

// -- Couleur 1 : Bleu fonce --
const COULEUR_1 = "#08194e";
// -- Couleur 2 : Jaune fonce --
const COULEUR_2 = "#c19e07";

function Dashboard({ depot1, depot2, user1, user2, mode = "repos" }: PropsDashboard) {
  if (mode === "users" && user1 && user2) {
    return (
      <div className="dashboard">
        <div className="dashboard-cartes">
          <UserInfoCard {...user1} couleur={COULEUR_1} />
          <UserInfoCard {...user2} couleur={COULEUR_2} />
        </div>
      </div>
    );
  }

  if (mode === "repos" && depot1 && depot2) {
    return (
      <div className="dashboard">
        {/* -- Cartes d'information cote a cote -- */}
        <div className="dashboard-cartes">
          <RepoInfoCard {...depot1} couleur={COULEUR_1} />
          <RepoInfoCard {...depot2} couleur={COULEUR_2} />
        </div>

        {/* -- Graphique des commits par mois -- */}
        <CommitsChart
          nomDepot1={depot1.nom}
          nomDepot2={depot2.nom}
          commitsDepot1={depot1.commitsParSemaine}
          commitsDepot2={depot2.commitsParSemaine}
          couleur1={COULEUR_1}
          couleur2={COULEUR_2}
        />

        {/* -- Statistique de reactivite sur les Issues -- */}
        <IssuesStat
          nomDepot1={depot1.nom}
          nomDepot2={depot2.nom}
          tempsDepot1={depot1.tempsOuvertureIssues}
          tempsDepot2={depot2.tempsOuvertureIssues}
          couleur1={COULEUR_1}
          couleur2={COULEUR_2}
        />
      </div>
    );
  }

  return null;
}

export default Dashboard;
