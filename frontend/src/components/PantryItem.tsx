import React from "react"

interface PantryItemCardProps {
  name: string
}

export default function PantryItemCard({ name }: PantryItemCardProps) {
  return (
    <div className="bg-green-100 text-green-800 font-medium rounded-md px-4 py-2 shadow">
      {name}
    </div>
  )
}
