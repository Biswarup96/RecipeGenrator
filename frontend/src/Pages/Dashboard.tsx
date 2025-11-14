
import { Button } from '../components/Button'
import { Link } from 'react-router-dom'



const Dashboard = () => {
  return (
    <div className="p-10 text-center">
      <h1 className="text-3xl font-bold mb-6 text-green-600">Dashboard</h1>
      <p className="text-gray-600 mb-8">Welcome to your cooking dashboard! Choose an action below:</p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-center">
        <Link to="/recipes"><Button>🍲 Browse Recipes</Button></Link>
        <Link to="/pantry"><Button>🥫 Manage Pantry</Button></Link>
        <Link to="/favorites"><Button>❤️ Favorites</Button></Link>
        <Link to="/shopping-list"><Button>🛒 Shopping List</Button></Link>
        <Link to="/meal-planner"><Button>📅 Meal Planner</Button></Link>
        <Button onClick={() => alert('Coming Soon!')}>📊 Nutrition Stats</Button>
      </div>
    </div>
  )
}

export default Dashboard
