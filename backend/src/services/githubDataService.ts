// ========================================================================
// FICHIER : githubDataService.ts
// ROLE   : Recuperer toutes les donnees d'un depot GitHub en faisant
//          plusieurs appels API en parallele, puis les retourner formatees.
// ========================================================================

// ========================================================================
// TYPES : La forme d'un depot GitVsGit une fois traite
// ========================================================================
export interface UserData {
  login: string;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
}

export interface DonneesDepot {
  nom: string;
  description: string;
  lien: string;
  etoiles: number;
  forks: number;
  langage: string;
  dateCreation: string;
  nbContributeurs: number;
  commitsParSemaine: number[];     // 52 chiffres (une valeur par semaine sur 1 an)
  tempsOuvertureIssues: number;    // en jours (moyenne)
}

// ========================================================================
// FONCTION PRIVEE : calculerTempsOuvertureIssues
// ENTREE   : Une liste d'issues GitHub fermees
// SORTIE   : Le nombre de jours moyen entre l'ouverture et la fermeture
// ========================================================================
function calculerTempsOuvertureIssues(issues: any[]): number {
  if (issues.length === 0) return 0;

  const durees = issues
    .filter(issue => issue.closed_at && issue.created_at)
    .map(issue => {
      const ouvertureDiff =
        new Date(issue.closed_at).getTime() - new Date(issue.created_at).getTime();
      // -- Conversion de millisecondes en jours --
      return ouvertureDiff / (1000 * 60 * 60 * 24);
    });

  if (durees.length === 0) return 0;
  const total = durees.reduce((somme, duree) => somme + duree, 0);
  return Math.round(total / durees.length);
}

// ========================================================================
// FONCTION : recupererDonneesDepot
// ENTREE   : Le nom du depot au format "owner/repo" (ex: "facebook/react")
// SORTIE   : Un objet DonneesDepot complet
// COMMENT  : Les 4 appels GitHub sont lances EN MEME TEMPS (Promise.all)
//            pour aller plus vite.
// ========================================================================
export async function recupererDonneesDepot(nomDepot: string): Promise<DonneesDepot> {
  const enteteGitHub = {
    "Accept": "application/vnd.github.v3+json",
    "User-Agent": "GitVsGit-App",
    ...(process.env.GITHUB_TOKEN
      ? { "Authorization": `Bearer ${process.env.GITHUB_TOKEN}` }
      : {}),
  };

  const urlBase = `https://api.github.com/repos/${nomDepot}`;

  console.log(`======== RECUPERATION DONNEES : ${nomDepot} ========`);

  // -- Lancement de tous les appels en meme temps --
  const [repoBaseReponse, commitsReponse, issuesReponse, contributeursReponse] =
    await Promise.all([
      // -- Appel 1 : Infos de base du depot --
      fetch(urlBase, { headers: enteteGitHub }),
      // -- Appel 2 : Activite des commits (52 semaines) --
      fetch(`${urlBase}/stats/commit_activity`, { headers: enteteGitHub }),
      // -- Appel 3 : Issues fermees (pour calculer le delai moyen) --
      fetch(`${urlBase}/issues?state=closed&per_page=30`, { headers: enteteGitHub }),
      // -- Appel 4 : Top contributeurs --
      fetch(`${urlBase}/contributors?per_page=5&anon=true`, { headers: enteteGitHub }),
    ]);

  // -- Verification : le depot doit exister --
  if (!repoBaseReponse.ok) {
    console.error(`Depot introuvable : ${nomDepot} - Statut : ${repoBaseReponse.status}`);
    throw new Error(`Le depot "${nomDepot}" n'existe pas ou est inaccessible.`);
  }

  // -- Lecture des donnees JSON --
  const infoBase: any = await repoBaseReponse.json();
  const donneesCommits: any = commitsReponse.ok ? await commitsReponse.json() : [];
  const donneesIssues: any = issuesReponse.ok ? await issuesReponse.json() : [];
  const donneesContributeurs: any = contributeursReponse.ok
    ? await contributeursReponse.json()
    : [];

  // -- Extraction des commits par semaine (la valeur "total" de chaque semaine) --
  const commitsParSemaine: number[] = Array.isArray(donneesCommits)
    ? donneesCommits.map((semaine: any) => semaine.total || 0)
    : new Array(52).fill(0);

  return {
    nom: infoBase.full_name,
    description: infoBase.description || "Pas de description.",
    lien: infoBase.html_url,
    etoiles: infoBase.stargazers_count || 0,
    forks: infoBase.forks_count || 0,
    langage: infoBase.language || "Non specifie",
    dateCreation: infoBase.created_at || "",
    nbContributeurs: Array.isArray(donneesContributeurs) ? donneesContributeurs.length : 0,
    commitsParSemaine,
    tempsOuvertureIssues: calculerTempsOuvertureIssues(
      Array.isArray(donneesIssues) ? donneesIssues : []
    ),
  };
}

// ========================================================================
// FONCTION : recupererDonneesUtilisateur
// ENTREE   : Le nom d'utilisateur (ex: "torvalds")
// SORTIE   : Un objet UserData
// ========================================================================
export async function recupererDonneesUtilisateur(username: string): Promise<UserData> {
  const enteteGitHub = {
    "Accept": "application/vnd.github.v3+json",
    "User-Agent": "GitVsGit-App",
    ...(process.env.GITHUB_TOKEN
      ? { "Authorization": `Bearer ${process.env.GITHUB_TOKEN}` }
      : {}),
  };

  const url = `https://api.github.com/users/${username}`;
  console.log(`======== RECUPERATION UTILISATEUR : ${username} ========`);

  const reponse = await fetch(url, { headers: enteteGitHub });

  if (!reponse.ok) {
    console.error(`Utilisateur introuvable : ${username} - Statut : ${reponse.status}`);
    throw new Error(`L'utilisateur "${username}" n'existe pas ou est inaccessible.`);
  }

  const data: any = await reponse.json();

  return {
    login: data.login,
    avatar_url: data.avatar_url,
    html_url: data.html_url,
    bio: data.bio,
    public_repos: data.public_repos,
    followers: data.followers,
    following: data.following,
    created_at: data.created_at,
  };
}
