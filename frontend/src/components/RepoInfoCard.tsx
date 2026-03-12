// ========================================================================
// FICHIER : RepoInfoCard.tsx
// ROLE   : Carte affichant les informations de base d'un depot GitHub.
//          (nom, description, stars, forks, langage, contributeurs)
// ========================================================================

interface PropsCarte {
  nom: string;
  description: string;
  lien: string;
  etoiles: number;
  forks: number;
  langage: string;
  dateCreation: string;
  nbContributeurs: number;
  couleur: string;
}

// -- Formate un grand nombre : 18500 -> "18.5k" --
function formaterNombre(n: number): string {
  if (n >= 1000) return (n / 1000).toFixed(1) + "k";
  return n.toString();
}

function RepoInfoCard(props: PropsCarte) {
  const annee = props.dateCreation ? new Date(props.dateCreation).getFullYear() : "?";

  return (
    <div className="carte-repo" style={{ borderTopColor: props.couleur }}>
      <a href={props.lien} target="_blank" rel="noopener noreferrer" className="carte-repo-titre">
        {props.nom}
      </a>
      <p className="carte-repo-description">
    {props.description.length > 120
      ? props.description.slice(0, 120) + "..."
      : props.description}
  </p>

      <div className="carte-repo-stats">
        <div className="stat">
          <span className="stat-valeur" style={{ color: props.couleur }}>
            {formaterNombre(props.etoiles)}
          </span>
          <span className="stat-label">Etoiles</span>
        </div>
        <div className="stat">
          <span className="stat-valeur" style={{ color: props.couleur }}>
            {formaterNombre(props.forks)}
          </span>
          <span className="stat-label">Forks</span>
        </div>
        <div className="stat">
          <span className="stat-valeur" style={{ color: props.couleur }}>
            {props.nbContributeurs}
          </span>
          <span className="stat-label">Contributeurs</span>
        </div>
        <div className="stat">
          <span className="stat-valeur" style={{ color: props.couleur }}>
            {annee}
          </span>
          <span className="stat-label">Creation</span>
        </div>
      </div>

      <span className="carte-repo-langage">{props.langage}</span>
    </div>
  );
}

export default RepoInfoCard;
