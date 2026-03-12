// ========================================================================
// FICHIER : CompareForm.tsx
// ROLE   : Formulaire de saisie des deux entites (depots ou utilisateurs).
//          Affiche deux champs texte et un bouton de lancement.
// ========================================================================

import { useState } from "react";

interface PropsFormulaire {
  onComparer: (entite1: string, entite2: string, mode: "repos" | "users") => void;
  enChargement: boolean;
}

function CompareForm({ onComparer, enChargement }: PropsFormulaire) {
  const [mode, setMode] = useState<"repos" | "users">("repos");
  const [val1, setVal1] = useState("facebook/react");
  const [val2, setVal2] = useState("vuejs/core");

  function gererSoumission(e: React.FormEvent) {
    e.preventDefault();
    if (val1.trim() && val2.trim()) {
      onComparer(val1.trim(), val2.trim(), mode);
    }
  }

  function changerMode(nouveauMode: "repos" | "users") {
    if (nouveauMode === mode) return;
    setMode(nouveauMode);
    if (nouveauMode === "repos") {
      setVal1("facebook/react");
      setVal2("vuejs/core");
    } else {
      setVal1("torvalds");
      setVal2("affaan-m");
    }
  }

  return (
    <form className="formulaire-comparaison" onSubmit={gererSoumission}>
      {/* -- Onglets Dépôts / Comptes -- */}
      <div className="onglets-mode">
        <button
          type="button"
          className={`onglet-btn ${mode === "repos" ? "actif" : ""}`}
          onClick={() => changerMode("repos")}
        >
          Dépôts
        </button>
        <button
          type="button"
          className={`onglet-btn ${mode === "users" ? "actif" : ""}`}
          onClick={() => changerMode("users")}
        >
          Comptes
        </button>
      </div>

      <div className="champs-depots" style={{ marginTop: "1rem" }}>
        <div className="champ-groupe">
          <label className="champ-label">
            {mode === "repos" ? "Dépôt 1" : "Utilisateur 1"}
          </label>
          <input
            className="champ-input"
            type="text"
            placeholder={mode === "repos" ? "ex: facebook/react" : "ex: torvalds"}
            value={val1}
            onChange={(e) => setVal1(e.target.value)}
            disabled={enChargement}
          />
        </div>

        <div className="separateur-vs">VS</div>

        <div className="champ-groupe">
          <label className="champ-label">
             {mode === "repos" ? "Dépôt 2" : "Utilisateur 2"}
          </label>
          <input
            className="champ-input"
            type="text"
            placeholder={mode === "repos" ? "ex: vuejs/core" : "ex: danabramov"}
            value={val2}
            onChange={(e) => setVal2(e.target.value)}
            disabled={enChargement}
          />
        </div>
      </div>

      <button
        type="submit"
        className="bouton-comparer"
        disabled={!val1.trim() || !val2.trim() || enChargement}
      >
        {enChargement ? "Analyse en cours..." : "Comparer"}
      </button>
    </form>
  );
}

export default CompareForm;
