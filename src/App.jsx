import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'

function App() {
  const [recepti, setRecepti] = useState()
  return (
    <div>
      <Outlet context={{ recepti, setRecepti }} />
    </div>
  )
}

export default App