import React from 'react'
import { Button } from '../button'

function Header() {
  return (
    <div className='p-4 shadow-sm  flex justify-between items-center px-5' >
        <img  src='/logo.svg' className='h-8 w-auto'/>
        <div>
            <Button>Sign in</Button>
        </div>
    </div>
  )
}

export default Header