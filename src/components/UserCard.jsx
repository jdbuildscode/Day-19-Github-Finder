function UserCard({ user }) {
  return (
    <div className="user-card">

      <div className="user-main">
        <img
          src={user.avatar_url}
          alt={user.login}
          className="avatar"
        />
        <div className="user-info">
          <h2>{user.name || user.login}</h2>
          <p className="username">@{user.login}</p>
          {user.bio && <p className="bio">{user.bio}</p>}
          {user.location && <p className="location">📍 {user.location}</p>}
          {user.blog && (
            <a href={user.blog} target="_blank" className="blog">
              🔗 {user.blog}
            </a>
          )}
        </div>
      </div>

      <div className="user-stats">
        <div className="stat">
          <span className="stat-number">{user.public_repos}</span>
          <span className="stat-label">Repos</span>
        </div>
        <div className="stat">
          <span className="stat-number">{user.followers}</span>
          <span className="stat-label">Followers</span>
        </div>
        <div className="stat">
          <span className="stat-number">{user.following}</span>
          <span className="stat-label">Following</span>
        </div>
      </div>

        <a
        href={user.html_url}
        target="_blank"
        className="profile-link"
      >
        View on GitHub →
      </a>

    </div>
  )
}

export default UserCard