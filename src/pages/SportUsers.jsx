import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import API from '../services/api'
import Navbar from '../components/Navbar'

function SportUsers() {

  const { id } = useParams()

  const [users, setUsers] = useState([])

  const getUsers = async () => {

    try {

      const response = await API.get(
        `/api/enrollments/sport/${id}`
      )

      console.log(response.data)

      setUsers(response.data)

    } catch (error) {

      console.log(error)

      alert(
        error.response?.data?.message ||
        'Failed to load users'
      )
    }
  }

  useEffect(() => {

    getUsers()

  }, [])

  return (
    <>
      <Navbar />

      <div className='container mt-4'>

        <h2 className='mb-4 text-center'>
          Enrolled Users
        </h2>

        {
          users.length === 0 ?

            <h5 className='text-center'>
              No users enrolled
            </h5>

            :

            <div className='row'>

              {
                users.map((user) => (

                  <div
                    className='col-md-4'
                    key={user.id}
                  >

                    <div className='card p-3 mb-4 shadow'>

                      <h4>
                        {user.studentName}
                      </h4>

                      <p>
                        <strong>Age :</strong> {user.age}
                      </p>

                      <p>
                        <strong>Sport ID :</strong> {user.sportId}
                      </p>

                      <p>
                        <strong>Enrollment ID :</strong> {user.id}
                      </p>

                    </div>

                  </div>
                ))
              }

            </div>
        }

      </div>
    </>
  )
}

export default SportUsers