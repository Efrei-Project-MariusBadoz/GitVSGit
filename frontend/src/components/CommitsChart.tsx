// ========================================================================
// FICHIER : CommitsChart.tsx
// ROLE   : Graphique en barres comparant l'activite des commits
//          des deux depots sur les 52 dernieres semaines.
//          Utilise Recharts (BarChart).
// ========================================================================

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface PropsGraphique {
  nomDepot1: string;
  nomDepot2: string;
  commitsDepot1: number[];
  commitsDepot2: number[];
  couleur1: string;
  couleur2: string;
}

function CommitsChart(props: PropsGraphique) {
  // -- Construction des donnees pour Recharts --
  // -- On agrege par mois (4 semaines) pour que le graphique soit lisible --
  const donneesParMois = [];
  const nomsMois = [
    "Jan", "Fev", "Mar", "Avr", "Mai", "Jun",
    "Jul", "Aou", "Sep", "Oct", "Nov", "Dec",
  ];

  for (let mois = 0; mois < 12; mois++) {
    const debut = mois * 4;
    const fin = debut + 4;

    const totalDepot1 = props.commitsDepot1.slice(debut, fin).reduce((s, v) => s + v, 0);
    const totalDepot2 = props.commitsDepot2.slice(debut, fin).reduce((s, v) => s + v, 0);

    donneesParMois.push({
      mois: nomsMois[mois],
      [props.nomDepot1]: totalDepot1,
      [props.nomDepot2]: totalDepot2,
    });
  }

  return (
    <div className="graphique-conteneur">
      <h3 className="graphique-titre">Commits par mois (12 derniers mois)</h3>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={donneesParMois} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#bfdbfe" />
          <XAxis dataKey="mois" tick={{ fill: "#1e3a5f", fontSize: 12 }} />
          <YAxis tick={{ fill: "#1e3a5f", fontSize: 12 }} />
          <Tooltip
            contentStyle={{ backgroundColor: "#e8f4ff", border: "1px solid #93c5fd", color: "#1e3a5f" }}
          />
          <Legend wrapperStyle={{ color: "#1e3a5f" }} />
          <Bar dataKey={props.nomDepot1} fill={props.couleur1} radius={[4, 4, 0, 0]} />
          <Bar dataKey={props.nomDepot2} fill={props.couleur2} radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default CommitsChart;
