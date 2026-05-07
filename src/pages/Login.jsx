import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API from '../services/api'

function Login() {

    const navigate = useNavigate()

    const [login, setLogin] = useState({
        email: '',
        password: ''
    })

    const handleChange = (e) => {

        setLogin({
            ...login,
            [e.target.name]: e.target.value
        })
    }
    const handleSubmit = async (e) => {

        e.preventDefault()

        try {

            const response = await API.post(
                '/api/users/login',
                login
            )

            localStorage.setItem(
                'token',
                response.data.token
            )

            const token = response.data.token

            const payload = JSON.parse(atob(token.split('.')[1]))

            localStorage.setItem('role', payload.role)

            toast.success("Login successful 🎉")
            navigate('/sports')

        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Login failed ❌"
            )
        }
    }
    return (
        <div className='container mt-5'>

            <div className='card p-4 col-md-6 mx-auto'>

                <h2 className='text-center mb-4'>Login</h2>

                <form onSubmit={handleSubmit}>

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

                    <button className='btn btn-success w-100'>
                        Login
                    </button>

                </form>

                <Link to='/register' className='mt-3 text-center'>
                    Create account
                </Link>

            </div>

        </div>
    )
}

export default Login