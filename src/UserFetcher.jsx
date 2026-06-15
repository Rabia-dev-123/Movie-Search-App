import { useState, useEffect } from "react"

function UserFetcher() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => {
        setUsers(data)
        setLoading(false)
      })
  }, [])

  return (
    <div>
      {loading ? (
        <p>Loading users...</p>
      ) : (
        <div>
          <h1>Showing {users.length} users</h1>
          <ul>
            {users.map((user) => (
              <li key={user.id}>
                <h3>{user.name}</h3>
                <p>{user.email}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default UserFetcher