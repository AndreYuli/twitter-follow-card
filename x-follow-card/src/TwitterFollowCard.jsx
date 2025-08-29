
import { useState } from "react";

function TwitterFollowCard({ children, userName, isFollowing }) {
  const [following, setFollowing] = useState(isFollowing);

  console.log('[TwitterFollowCard] render with userName', userName);

  const text = following ? 'Siguiendo' : 'Seguir';
  const buttonClassName = following ? 'tw-followCard-button is-following' : 'tw-followCard-button';

  const handleFollowClick = () => {
    setFollowing(!following);
  };

  return (
    <article className="twitter-follow-card">
      <header className="twitter-follow-card-header">
        <img
          className="twitter-follow-card-avatar"
          alt={`Avatar de ${userName}`}
          src={`https://unavatar.io/${userName}`}
        />
        <div className="twitter-follow-card-info">
          <strong>{children}</strong>
          <span className="twitter-follow-card-info-username">@{userName}</span>
        </div>
      </header>
      <aside>
        <button className={buttonClassName} onClick={handleFollowClick}>
          <span className="tw-followCard-text">{text}</span>
          <span className="tw-followCard-stopFollow">Dejar de seguir</span>
        </button>
      </aside>
    </article>
  );
}

export { TwitterFollowCard };
