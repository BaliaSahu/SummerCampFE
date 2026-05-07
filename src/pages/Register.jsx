import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import API from '../services/api'

function Register() {

  const navigate = useNavigate()

  const [user, setUser] = useState({
    name: '',
    email: '',
    password: '',
    role: 'USER'
  })

  const handleChange = (e) => {

    setUser({
      ...user,
      [e.target.name]: e.target.value
    })
  }
const handleSubmit = async (e) => {

    e.preventDefault()

    try {

      await API.post('/api/users/register', user)

      alert('Registration successful')

      navigate('/')

    } catch (error) {
      alert(error.response.data.message)
    }
  }
  return (
    <div className='container mt-5'>

      <div className='card p-4 col-md-6 mx-auto'>

        <h2 className='text-center mb-4'>Register</h2>

        <form onSubmit={handleSubmit}>

          <input
            type='text'
            name='name'
            placeholder='Name'
            className='form-control mb-3'
            onChange={handleChange}
          />

          <input
            type='email'
            name='email'
            placeholder='Email'
            className='form-control mb-3'
            onChange={handleChange}
          />
          <input
            type='password'
            name='password'
            placeholder='Password'
            className='form-control mb-3'
            onChange={handleChange}
          />

          <select
            name='role'
            className='form-control mb-3'
            onChange={handleChange}
          >
            <option value='USER'>USER</option>
            <option value='ADMIN'>ADMIN</option>
          </select>

          <button className='btn btn-primary w-100'>
            Register
          </button>

        </form>

        <Link to='/' className='mt-3 text-center'>
          Already have account?
        </Link>

      </div>

    </div>
  )
}

export default Register