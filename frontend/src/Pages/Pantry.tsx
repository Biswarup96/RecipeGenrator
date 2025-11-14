import React, { useEffect, useState } from 'react'
import PantryItemCard from '../components/PantryItem'


const Pantry = () => {
  const [items, setItems] = useState<any[]>([])

  useEffect(() => {
    const token = localStorage.getItem('token');
    fetch('http://127.0.0.1:8000/pantry', { headers: { Authorization: `Bearer ${token}` } })
      .then(res => res.json())
      .then(data => setItems(data.pantry || []))
      .catch(err => console.error(err))
  }, [])

  return (
    <div className="p-6">
      <h2 className="text-3xl font-semibold mb-6">My Pantry</h2>
      {items.length > 0 ? (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {items.map((item, i) => <PantryItemCard key={i} item={item} />)}
        </div>
      ) : (
        <p>No pantry items found.</p>
      )}
    </div>
  )
}

export default Pantry
