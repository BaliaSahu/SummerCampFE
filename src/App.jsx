import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Register from './pages/Register'
import Sports from './pages/Sports'
import AddSport from './pages/AddSport'
import Enroll from './pages/Enroll'
import Users from './pages/Users'
import SportUsers from './pages/SportUsers'

import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Login from './pages/Login'

function App() {

  return (<><BrowserRouter>

    <Routes>

      <Route path='/' element={<Login />} />

      <Route path='/register' element={<Register />} />

      <Route path='/sports' element={<Sports />} />

      <Route path='/add-sport' element={<AddSport />} />

      <Route path='/enroll' element={<Enroll />} />

      <Route path='/users' element={<Users />} />
      <Route
        path="/sport-users/:id"
        element={<SportUsers />}
      />

    </Routes>

  </BrowserRouter>
    <ToastContainer
      position="top-right"
      autoClose={2000}
      hideProgressBar={false}
      newestOnTop
      closeOnClick
      pauseOnHover
      draggable
      theme="colored"
    />
  </>
  )
}

export default App