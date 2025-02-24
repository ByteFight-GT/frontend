
import React from 'react'

export default function SignupButton() {
  return (
    <button className="p-[3px] relative">
    <div className="absolute inset-0 bg-gradient-to-r from-white to-yellow-500 rounded-lg" />
    <div className="px-8 py-2  bg-black rounded-[6px]  relative group transition duration-200 text-white font-bold hover:bg-transparent hover:text-black">
      Get Started
    </div>
  </button>
  )
}

