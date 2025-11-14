import React from 'react'

export const Loader: React.FC<{ size?: string }> = ({ size = 'h-8 w-8' }) => {
  return (
    <div className="flex items-center justify-center py-4">
      <div
        className={`border-4 border-t-transparent border-green-600 rounded-full animate-spin ${size}`}
      />
    </div>
  )
}
