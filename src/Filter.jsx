import React from 'react'

export default function Filter({ setTitleFilter, setRateFilter }) {

    

  return (

    
<div>
        
        <input
        type="text"
        placeholder="Filter by title"
        onChange={(e) => setTitleFilter(e.target.value)}
      />

      <input
        type="number"
        placeholder="Filter by rating"
        onChange={(e) => setRateFilter(Number(e.target.value))}
      />

    </div>
  )
}
