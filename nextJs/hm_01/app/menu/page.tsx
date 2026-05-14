import React from 'react'
import Link from 'next/link';
const page = () => {
  return (
    <div>
      menu
      <ul className='flex gap-4'> 
        <Link href="/">Home</Link>
        <Link href = "/comments">Comments</Link>
        <Link  href = "/users">Users</Link>
        <Link  href = "/page">Page</Link>
      </ul>
    </div>
  )
}

export default page;
