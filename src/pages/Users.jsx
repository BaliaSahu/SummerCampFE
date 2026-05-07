import { useEffect, useState } from 'react'
import API from '../services/api'
import Navbar from '../components/Navbar'

function Users() {

  const [users, setUsers] = useState([])

  const getUsers = async () => {

    const response = await API.get('/api/users')

    setUsers(response.data)
  }

  useEffect(() => {
    getUsers()
  }, [])
    return (
    <>

      <Navbar />

      <div className='container mt-4'>

        <h2 className='mb-4'>Users</h2>

        <table className='table table-bordered'>

          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
            </tr>
          </thead>

          <tbody>
                        {
              users.map((user) => (

                <tr key={user.id}>

                  <td>{user.name}</td>

                  <td>{user.email}</td>

                  <td>{user.role}</td>

                </tr>
              ))
            }

          </tbody>

        </table>

      </div>

    </>
  )
}

export default Users