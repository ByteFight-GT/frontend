
import React from 'react'
import Link from 'next/link'

export default function SignupButton() {
  return (
    <Link href="/signup">
      
        <button className="p-[3px] relative">
          <div className="absolute inset-0 bg-gradient-to-r from-white to-yellow-500 rounded-lg" />
          <div className="px-8 py-2 bg-black rounded-[6px] relative group transition duration-200 text-white font-bold hover:bg-transparent hover:text-black">
            Register
          </div>
        </button>
      
    </Link>
  )
}

