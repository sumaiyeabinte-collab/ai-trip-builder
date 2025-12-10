import React from 'react'
import { Button } from '../button'
import { Link } from 'react-router-dom'

function Hero() {
  return (
    <div className='flex flex-col items-center mx-56 gap-9'>
        <h1 className='font-extrabold text-lime-800 text-[50px] text-center mt-16'>Find the Best Place for Your Next Trip...🌍</h1>
        <p className='text-xl text-center'>Our AI analyzes your interests, budget, and time to create a simple and practical travel plan.</p>
        
        <Link to={'/create-trip'}><Button>Let the Genie Plan It!</Button></Link>
        

    </div>
  )
}

export default Hero