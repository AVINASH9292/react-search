import React from 'react'
import DoctorCard from './DoctorCard'

function Home() {
  return (
    <div>
      <h1>All Doctors (Home Page)</h1>
        <DoctorCard 
            name="Dr. Avinash Reddy"
            specialization="Cardiologist"
            gender="Male"/>
        <DoctorCard
            name="Dr. Bhagyasri"
            specialization="Neurologist"
            gender="Female"/>
        <DoctorCard
            name="Dr. Bob"
            specialization="Orthopedic Surgeon"
            gender="Male"/>
        <DoctorCard
            name="Dr. Bruce Banner"
            specialization="Pediatrician"
            gender="Female"/>
    </div>
  )
}
export default Home