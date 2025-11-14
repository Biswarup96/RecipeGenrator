import React, { useEffect, useState } from 'react'
import RecipeCard from '../components/RecipeCard'


const Recipes = () => {
  const [recipes, setRecipes] = useState<any[]>([])

  useEffect(() => {
    const token = localStorage.getItem('token');
    fetch('http://127.0.0.1:8000/recipes', { headers: { Authorization: `Bearer ${token}` } })
      .then(res => res.json())
      .then(data => setRecipes(data.recipes || []))
      .catch(err => console.error(err))
  }, [])

  return (
    <div className="p-6">
      <h2 className="text-3xl font-semibold mb-6">Recipes</h2>
      {recipes.length > 0 ? (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {recipes.map((recipe, i) => (
            <RecipeCard key={i} title={recipe.title} ingredients={recipe.ingredients} />
          ))}
        </div>
      ) : (
        <p>No recipes available.</p>
      )}
    </div>
  )
}

export default Recipes
