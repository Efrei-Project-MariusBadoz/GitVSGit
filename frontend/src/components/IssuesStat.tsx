// ========================================================================
// FICHIER : IssuesStat.tsx
// ROLE   : Affiche et compare le temps moyen de fermeture des Issues
//          des deux depots, avec des barres de progression visuelles.
// ========================================================================

interface PropsIssues {
  nomDepot1: string;
  nomDepot2: string;
  tempsDepot1: number;
  tempsDepot2: number;
  couleur1: string;
  couleur2: string;
}

function IssuesStat(props: PropsIssues) {
  const maxJours = Math.max(props.tempsDepot1, props.tempsDepot2, 1);

  function largeurBarre(jours: number): string {
    return `${Math.round((jours / maxJours) * 100)}%`;
  }

  function afficherJours(jours: number): string {
    if (jours === 0) return "Donnee indisponible";
    if (jours === 1) return "1 jour";
    return `${jours} jours`;
  }

  return (
    <div className="graphique-conteneur">
      <h3 className="graphique-titre">Temps moyen de fermeture des Issues</h3>
      <p className="graphique-sous-titre">
        Plus c'est court, plus le projet est reactif aux problemes signales.
      </p>

      <div className="issues-comparaison">
        <div className="issue-ligne">
          <span className="issue-nom" style={{ color: props.couleur1 }}>
            {props.nomDepot1.split("/")[1]}
          </span>
          <div className="issue-barre-fond">
            <div
              className="issue-barre-remplie"
              style={{ width: largeurBarre(props.tempsDepot1), backgroundColor: props.couleur1 }}
            />
          </div>
          <span className="issue-valeur">{afficherJours(props.tempsDepot1)}</span>
        </div>

        <div className="issue-ligne">
          <span className="issue-nom" style={{ color: props.couleur2 }}>
            {props.nomDepot2.split("/")[1]}
          </span>
          <div className="issue-barre-fond">
            <div
              className="issue-barre-remplie"
              style={{ width: largeurBarre(props.tempsDepot2), backgroundColor: props.couleur2 }}
            />
          </div>
          <span className="issue-valeur">{afficherJours(props.tempsDepot2)}</span>
        </div>
      </div>
    </div>
  );
}

export default IssuesStat;
