import React from 'react'
import { Link } from "react-router-dom"

function UserCard(props) {
    const {Object}=props;
  return (
    <>
    <div key={Object.id}>
    <Link className='flex gap-2 items-center p-2 hover:bg-gray-100 transition cursor-pointer' to={`/${Object.id}`}>
                <img src={Object.userData.photoURL} className='rounded-full h-12' />
                <p> {Object.userData.displayName}</p>
        </Link>
    </div>
    
    </>
  )
}

export default UserCard