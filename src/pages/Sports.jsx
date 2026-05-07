import { useEffect, useState } from 'react'
import API from '../services/api'
import Navbar from '../components/Navbar'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

function Sports() {

    const [sports, setSports] = useState([])

    const role = localStorage.getItem('role')
    const navigate = useNavigate()

    const getSports = async () => {

        const response = await API.get('/api/sports')

        setSports(response.data)
    }

    const deleteSport = async (id) => {
        try{

        await API.delete(`/api/sports/${id}`)

        
        toast.success("Sport Deleted Successfully 🗑️");

        getSports()
        }catch(error){
            toast.error("Failed to delete sport ❌");
        }
    }
    useEffect(() => {
        getSports()
    }, [])

    return (
        <>

            <Navbar />

            <div className='container mt-4'>

                <h2 className='mb-4'>Sports</h2>

                <div className='row'>

                    {
                        sports.map((sport) => (

                            <div className='col-md-4 mb-4' key={sport.id}>

                                <div className='card p-3'>

                                    <h4>{sport.name}</h4>

                                    <p>
                                        Coach : {sport.coachName}
                                    </p>
                                    <p>
                                        Capacity : {sport.capacity}
                                    </p>

                                    {
                                        role === 'ADMIN' &&
                                        <button
                                            className='btn btn-danger'
                                            onClick={() => deleteSport(sport.id)}
                                        >
                                            Delete
                                        </button>
                                    }
                                    {
                                        role === 'ADMIN' &&
                                        <button
                                            className='btn btn-primary mt-2'
                                            onClick={() =>
                                                navigate(`/sport-users/${sport.id}`)
                                            }
                                        >
                                            View Enrolled Users
                                        </button>
                                    }

                                </div>

                            </div>
                        ))
                    }

                </div>

            </div>

        </>
    )
}

export default Sports