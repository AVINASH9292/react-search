import React from 'react'
import Navbar from './components/navbar.jsx'
import Home from './components/Home.jsx'
import AddDoctor from './components/AddDoctor.jsx'
import Patients from './components/Patients.jsx'

function App() {
  return (
    <div>
         <Navbar />
         { /*<Home />
         <AddDoctor /> */}
         <Patients />
    </div>
  )
}
export default App
