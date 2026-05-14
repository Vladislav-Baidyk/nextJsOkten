import React from 'react'
import Link from 'next/link'
const page = () => {
  return (
    <div className='flex gap-16 p-4'>
      user comments
      <Link  href = "/menu">Menu</Link>
    </div>
  )
}

export default page
