import React from 'react'
import { Button } from '../button'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <div className='p-4 shadow-sm flex justify-between items-center px-5 w-full'>
      <div className='flex justify-between items-center w-full max-w-7xl mx-auto'>
        <Link to='/'>
          <img src='/logo.svg' alt="Logo" className='h-8 w-auto' />
        </Link>
        <div>
          <Button>Sign in</Button>
        </div>
      </div>
    </div>
  )
}

export default Header