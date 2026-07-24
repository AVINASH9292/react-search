import React, { useState } from 'react'
import axios from 'axios'

export default function AddDoctor() {
    const [name, setName] = useState('')
    const [specialization, setSpecialization] = useState('')
    const [age, setAge] = useState('')
    const [gender, setGender] = useState('')
    const [salary, setSalary] = useState('')
    function handleSubmit() {

        let newDoctor = {
            name, gender, age, specialization, salary
        }
        console.log("New Doctor:", newDoctor)
        axios.post("https://doc-back1.onrender.com/doctors", newDoctor)
            .then((res) => {
                console.log("Response from backend:", res)
            })
        setName("")
        setSpecialization("")
        setAge("")
        setGender("")
        setSalary("")
    }

    return (
        <div className='container'>
            <input
                type="text"
                placeholder="Enter Doctor Name"
                value={name}
                onChange={(e) => setName(e.target.value)} /> <br />
            <input
                type="text"
                placeholder="Enter Doctor Specialization"
                value={specialization}
                onChange={(e) => setSpecialization(e.target.value)} /> <br />
            <input
                type="number"
                placeholder="Enter Doctor Age"
                value={age}
                onChange={(e) => setAge(e.target.value)} /> <br />
            <input
                type="text"
                placeholder="Enter Doctor Gender"
                value={gender}
                onChange={(e) => setGender(e.target.value)} /> <br />
            <input
                type="number"
                placeholder="Enter Doctor Salary"
                value={salary}
                onChange={(e) => setSalary(e.target.value)} /> <br />
            <button onClick={handleSubmit}>Submit</button>
        </div>
    )
}
