import React from 'react';

// ========================================================================
// TYPE : Les donnees recues de l'API githubDataService pour un utilisateur
// ========================================================================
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

// ========================================================================
// TYPE : Props du composant, incluant la couleur du theme specifique
// ========================================================================
interface PropsUserInfoCard extends UserData {
  couleur: string;
}

function UserInfoCard({
  login,
  avatar_url,
  html_url,
  bio,
  public_repos,
  followers,
  following,
  created_at,
  couleur,
}: PropsUserInfoCard) {
  // Formatage de la date de creation d'un compte
  const dateFormatee = new Date(created_at).toLocaleDateString("fr-FR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="carte-info" style={{ borderTop: `4px solid ${couleur}` }}>
      {/* -- Avatar (photo du compte) + Nom -- */}
      <div className="entete-carte-user" style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
        <img 
          src={avatar_url} 
          alt={`Avatar de ${login}`} 
          style={{ width: '64px', height: '64px', borderRadius: '50%', marginRight: '1rem', border: `2px solid ${couleur}` }} 
        />
        <div>
          <h2 className="titre-repo">
            <a href={html_url} target="_blank" rel="noopener noreferrer" style={{ color: couleur, textDecoration: 'none' }}>
              @{login}
            </a>
          </h2>
          <span className="langage-badge" style={{ backgroundColor: `${couleur}20`, color: couleur }}>
            Membre depuis {dateFormatee}
          </span>
        </div>
      </div>

      <p className="description-repo">{bio || "Pas de bio renseignée."}</p>

      {/* -- Statistiques cles -- */}
      <div className="stats-grille">
        <div className="stat-item">
          <span className="stat-icone" style={{ color: couleur }}>
            👥
          </span>
          <span className="stat-valeur">{followers.toLocaleString("fr-FR")}</span>
          <span className="stat-label">Followers</span>
        </div>

        <div className="stat-item">
          <span className="stat-icone" style={{ color: couleur }}>
            👀
          </span>
          <span className="stat-valeur">{following.toLocaleString("fr-FR")}</span>
          <span className="stat-label">Following</span>
        </div>

        <div className="stat-item">
          <span className="stat-icone" style={{ color: couleur }}>
            📦
          </span>
          <span className="stat-valeur">{public_repos.toLocaleString("fr-FR")}</span>
          <span className="stat-label">Dépôts publics</span>
        </div>
      </div>
    </div>
  );
}

export default UserInfoCard;
