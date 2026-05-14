function RepoCard({ repo }) {
  return (
    <div className="repo-card">
      <div className="repo-header">
        <a href={repo.html_url} target="_blank" className="repo-name">
          {repo.name}
        </a>
        <span className="repo-visibility">{repo.private ? "Private" : "Public"}</span>
      </div>

      {repo.description && (
        <p className="repo-desc">{repo.description}</p>
      )}

      <div className="repo-footer">
        {repo.language && (
          <span className="repo-lang">⬤ {repo.language}</span>
        )}
        <span className="repo-stars">⭐ {repo.stargazers_count}</span>
        <span className="repo-forks">🍴 {repo.forks_count}</span>
      </div>
    </div>
  )
}

export default RepoCard