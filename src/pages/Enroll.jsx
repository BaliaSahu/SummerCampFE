import { useEffect, useState } from 'react'
import API from '../services/api'
import Navbar from '../components/Navbar'

function Enroll() {

  const [sports, setSports] = useState([])

  const [enroll, setEnroll] = useState({
    studentName: '',
    age: '',
    sportId: ''
  })

  const getSports = async () => {

    const response = await API.get('/api/sports')

    setSports(response.data)
  }

  useEffect(() => {
    getSports()
  }, [])
const handleChange = (e) => {

    setEnroll({
      ...enroll,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {

    e.preventDefault()

    try {

      await API.post('/api/enrollments', enroll)

     
      toast.success("Enrolled successfully ✅")

    } catch (error) {
      alert(error.response.data.message)
    }
  }
  return (
    <>

      <Navbar />

      <div className='container mt-5'>

        <div className='card p-4 col-md-6 mx-auto'>

          <h2 className='text-center mb-4'>Enroll Sport</h2>

          <form onSubmit={handleSubmit}>

            <input
              type='text'
              name='studentName'
              placeholder='Student Name'
              className='form-control mb-3'
              onChange={handleChange}
            />

            <input
              type='number'
              name='age'
              placeholder='Age'
              className='form-control mb-3'
              onChange={handleChange}
            />
            <select
              name='sportId'
              className='form-control mb-3'
              onChange={handleChange}
            >

              <option>Select Sport</option>

              {
                sports.map((sport) => (

                  <option
                    value={sport.id}
                    key={sport.id}
                  >
                    {sport.name}
                  </option>
                ))
              }

            </select>

            <button className='btn btn-success w-100'>
              Enroll
            </button>

          </form>

        </div>
          </div>

    </>
  )
}

export default Enroll