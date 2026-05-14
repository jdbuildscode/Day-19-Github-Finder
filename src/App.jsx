import { useState } from 'react'
import './App.css'
import UserCard from './components/UserCard'
import RepoCard from './components/RepoCard'

function App() {
  const [username, setUsername] = useState("")
  const [user, setUser] = useState(null)
  const [repos, setRepos] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  async function searchUser() {
    if (username.trim() === "") return

    setLoading(true)
    setError("")
    setUser(null)
    setRepos([])

    try {
      let userResponse = await fetch("https://api.github.com/users/" + username)
      let userData = await userResponse.json()

      if (userData.message === "Not Found") {
        setError("User not found. Check the username.")
        setLoading(false)
        return
      }

      let reposResponse = await fetch("https://api.github.com/users/" + username + "/repos?sort=updated&per_page=6")
      let reposData = await reposResponse.json()

      setUser(userData)
      setRepos(reposData)
      setLoading(false)

    } catch (err) {
      setError("Something went wrong. Check your internet.")
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <div className="container">

        <div className="header">
          <h1>GitHub Finder</h1>
          <p>Search any GitHub profile</p>
        </div>

        <div className="search-box">
          <input
            type="text"
            placeholder="Enter GitHub username..."
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && searchUser()}
          />
          <button onClick={searchUser}>Search</button>
        </div>

        {error && <p className="error">{error}</p>}
        {loading && <p className="loading">Searching...</p>}
        {user && <UserCard user={user} />}
        {repos.length > 0 && (
          <div className="repos-section">
            <h2>Latest Repositories</h2>
            <div className="repos-grid">
              {repos.map(function(repo) {
                return <RepoCard key={repo.id} repo={repo} />
              })}
            </div>
          </div>
        )}

      </div>
    </div>
  )
}

export default App