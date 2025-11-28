import React, {useState} from 'react'
import axios from 'axios'
import { useEffect } from 'react'

const Dashboard = () => {
    const [data,setData] = useState([])
    const url="https://fakestoreapi.com/products."
    useEffect(()=>{
        const fetchdata = async ()=>{
            try {
                const response = await axios.get(url)
                console.log(response)
            } catch (error) {
                console.error(error)
                
            }
        }
        fetchdata()
    },[] )

    
  return (
    <div className='bg-amber-800 shadow-lg text-center text-3xl p-10 text-blue-10'>
      products
    </div>
  )
}

export default Dashboard
