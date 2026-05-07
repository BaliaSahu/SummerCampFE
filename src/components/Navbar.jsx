import { Link, useNavigate } from 'react-router-dom'

function Navbar() {

  const navigate = useNavigate()

  const role = localStorage.getItem('role')

  const logout = () => {

    localStorage.clear()
    navigate('/')
  }
    return (
    <nav className='navbar navbar-expand-lg navbar-dark bg-dark'>

      <div className='container'>

        <Link className='navbar-brand' to='/sports'>
          Summer Camp
        </Link>

        <div>

          <Link className='btn btn-light me-2' to='/sports'>
            Sports
          </Link>

          {
            role === 'ADMIN' &&
            <Link className='btn btn-warning me-2' to='/add-sport'>
              Add Sport
            </Link>
          }
           {
            role === 'ADMIN' &&
            <Link className='btn btn-info me-2' to='/users'>
              Users
            </Link>
          }

          {
            role === 'USER' &&
            <Link className='btn btn-success me-2' to='/enroll'>
              Enroll
            </Link>
          }

          <button
            className='btn btn-danger'
            onClick={logout}
          >
            Logout
          </button>

        </div>

      </div>

    </nav>
  )
}

export default Navbar