import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import {useClerk , UserButton , useUser} from '@clerk/clerk-react'


const Nvabar = () => {

    const navigate = useNavigate()
    const {user} = useUser()
    const {openSignIn} = useClerk()


  return (
    <div className='fixed z-5 w-full backdrop-blur-2xl cursor-pointer flex justify-between items-center py-3 px-4 sm:px-10 xl:px-20'>
       <img src={assets.logo} alt="logo" className='w-32 sm:w-44' onClick={() => 
       navigate('/')}/>

       {
        user ? <UserButton />
         : 
         (

             <button onClick={openSignIn} className='flex items-center gap-2 rounded-full text-sm cursor-pointer bg-[#5044E5] hover:bg-[#4339c2] text-white px-8 py-2 transition-colors duration-200 ml-4' >Get started <ArrowRight className='w-4 h-4 text-white'/></button>

        )
       }

      
    </div>
  )
}

export default Nvabar
