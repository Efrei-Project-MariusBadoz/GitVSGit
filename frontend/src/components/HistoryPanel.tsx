// ========================================================================
// FICHIER : HistoryPanel.tsx
// ROLE   : Panneau affichant l'historique des duels passes.
//          Charge les donnees depuis l'API /api/history au demarrage.
//          L'utilisateur peut rejouer un duel en cliquant dessus.
// ========================================================================

import { useEffect, useState } from "react";

interface EntreeHistorique {
  id: string;
  date: string;
  repo1: string;
  repo2: string;
  gagnantEtoiles: string;
}

interface PropsHistorique {
  onRejouer: (repo1: string, repo2: string) => void;
  // --- Nouvelle propriete pour mettre a jour le status global (App) au besoin ---
  onModifierHistorique: () => void;
}

function HistoryPanel({ onRejouer, onModifierHistorique }: PropsHistorique) {
  const [historique, setHistorique] = useState<EntreeHistorique[]>([]);
  const [chargement, setChargement] = useState(true);

  // -- Chargement de l'historique --
  const chargerHistorique = async () => {
    try {
      const reponse = await fetch("http://localhost:3001/api/history");
      const donnees = await reponse.json();
      setHistorique(donnees.historique || []);
    } catch {
      // -- Silencieux : si l'API est down, on affiche juste rien --
    } finally {
      setChargement(false);
    }
  };

  useEffect(() => {
    chargerHistorique();
  }, []);

  // -- Suppression d'une entree de l'historique --
  const supprimerEntree = async (id: string) => {
    try {
      const reponse = await fetch(`http://localhost:3001/api/history/${id}`, {
        method: 'DELETE',
      });
      if (reponse.ok) {
        // Option 1 : on recharge depuis le serveur
        chargerHistorique();
        // Option 2 : declencher la fonction du composant parent s'il y a un besoin specifique
        onModifierHistorique(); 
      }
    } catch (erreur) {
      console.error("Erreur lors de la suppression dans l'historique :", erreur);
    }
  };


  if (chargement || historique.length === 0) return null;

  return (
    <div className="historique-panneau">
      <h2 className="historique-titre">Historique des duels</h2>
      <div className="historique-liste">
        {historique.map((entree) => (
          <div key={entree.id} className="historique-entree" style={{ position: 'relative' }}>
            <button 
              className="bouton-supprimer"
              onClick={() => supprimerEntree(entree.id)}
              style={{
                position: 'absolute',
                top: '5px',
                right: '5px',
                background: 'transparent',
                border: 'none',
                color: '#ff4d4f', // Rouge pour la suppression
                cursor: 'pointer',
                fontSize: '1.2rem',
                padding: '0 5px',
              }}
              title="Supprimer ce duel"
            >
              &times;
            </button>

            <div className="historique-depots">
              <span className="historique-repo">{entree.repo1}</span>
              <span className="historique-separateur">vs</span>
              <span className="historique-repo">{entree.repo2}</span>
            </div>
            <div className="historique-meta">
              <span className="historique-date">{entree.date}</span>
              {/* Le gagnantEtoiles peut etre "N/A" depuis un compte utilisateur */}
              <span className="historique-gagnant">
                Gagnant : {entree.gagnantEtoiles.includes("/") ? entree.gagnantEtoiles.split("/")[1] : entree.gagnantEtoiles}
              </span>
            </div>
            <button
              className="bouton-rejouer"
              onClick={() => onRejouer(entree.repo1, entree.repo2)}
            >
              Rejouer
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HistoryPanel;
