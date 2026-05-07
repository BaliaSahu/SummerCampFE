import { useState } from 'react'
import API from '../services/api'
import Navbar from '../components/Navbar'
import axios from 'axios'

function AddSport() {

  const [sport, setSport] = useState({
    name: '',
    coachName: '',
    capacity: ''
  })

  const handleChange = (e) => {

    setSport({
      ...sport,
      [e.target.name]: e.target.value
    })
  }
const handleSubmit = async (e) => {

  e.preventDefault()

  try { 

    const token = localStorage.getItem('token')
    console.log("toekn",token);
    console.log(e.target?.value);
    const response = await axios.post(
      'http://localhost:8080/api/sports/add',
      sport,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )

    console.log(response.data)
    toast.success("Sport added successfully 🎯")
    

  } catch (error) {

    console.log(error)

    toast.error(
    error.response?.data?.message ||
    "Failed to add sport"
  )
  }
}
  return (
    <>

      <Navbar />

      <div className='container mt-5'>

        <div className='card p-4 col-md-6 mx-auto'>

          <h2 className='text-center mb-4'>Add Sport</h2>

          <form onSubmit={handleSubmit}>

            <input
              type='text'
              name='name'
              placeholder='Sport Name'
              className='form-control mb-3'
              onChange={handleChange}
            />

            <input
              type='text'
              name='coachName'
              placeholder='Coach Name'
              className='form-control mb-3'
              onChange={handleChange}
            />
             <input
              type='number'
              name='capacity'
              placeholder='Capacity'
              className='form-control mb-3'
              onChange={handleChange}
            />

            <button className='btn btn-primary w-100'>
              Add Sport
            </button>

          </form>

        </div>

      </div>

    </>
  )
}

export default AddSport