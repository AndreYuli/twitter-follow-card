import './App.css'

import { TwitterFollowCard } from './TwitterFollowCard.jsx'

const users = [
  {
    id: 1,
    name: 'Juanito',
    userName: 'juanito',
    isFollowing: true
  },
  {
    id: 2,
    name: 'Maria',
    userName: 'maria',
    isFollowing: false
  },
  {
    id: 3,
    name: 'Pepe',
    userName: 'pepe',
    isFollowing: true
  }
]

function App() {
  return (
    <section className="App">
      {users.map(user => (
        <TwitterFollowCard
          key={user.id}
          userName={user.userName}
          isFollowing={user.isFollowing}
        >
          {user.name}
        </TwitterFollowCard>
      ))}
    </section>
  )
}

export default App
