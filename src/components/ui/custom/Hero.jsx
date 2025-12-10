import React from 'react'
import { Button } from '../button'
import { Link } from 'react-router-dom'

function Hero() {
  return (
    <div className='relative w-full h-[600px] flex items-center justify-center'>
      {/* Background Image */}
      <div className='absolute inset-0'>
        <img src='/landing-bg.png' className='w-full h-full object-cover' alt="Travel Banner" />
        <div className='absolute inset-0 bg-black/40'></div>
      </div>

      {/* Content */}
      <div className='relative z-10 flex flex-col items-center gap-9 px-4'>
        <h1 className='font-extrabold text-white text-[50px] leading-tight text-center drop-shadow-md'>
          Find the Best Place for <br /> <span className='text-lime-400'>Your Next Trip...🌍</span>
        </h1>
        <p className='text-xl text-gray-200 text-center max-w-2xl drop-shadow-sm'>
          Our AI analyzes your interests, budget, and time to create a simple and practical travel plan tailored just for you.
        </p>

        <Link to={'/create-trip'}>
          <Button>Let the Genie Plan It!</Button>
        </Link>
      </div>
    </div>
  )
}
export default Hero