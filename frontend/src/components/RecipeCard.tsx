import React from "react"

interface RecipeCardProps {
  title: string
  ingredients: string[]
}

export default function RecipeCard({ title, ingredients }: RecipeCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition">
      <h3 className="text-lg font-semibold text-gray-800 mb-2">{title}</h3>
      <ul className="list-disc list-inside text-gray-600">
        {ingredients.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>
    </div>
  )
}
