import React, { useEffect } from 'react'
import { useState } from 'react'

function Github() {

    const [data,setData] = useState([])

useEffect(() => {
    fetch('https://api.github.com/users/Om-Pandey711').then(Response => Response.json()).then(data => {
        console.log(data)

        setData(data)
    })
},[])

    return (
       <>
       <div className='text-center flex bg-gray-600 text-4xl text-white p-5 m-4 rounded-2xl font-poppins border-l font-bold '><div className='p-2'>
        <img src={data.avatar_url} alt="Git Picture" width={300} className='rounded-2xl'/></div>Github Follower's: {data.followers} </div>
       </> 
    )
}

export default Github
