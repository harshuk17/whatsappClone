import React from 'react'
import { useAuth } from './AuthWrapper'

function Profile() {
  const {userData}= useAuth();
  console.log("name inside the profile component",userData.name);
  return <>
  <div>
  <h1>profile</h1>
  <div>
    <img src={userData.profile_pic} alt="profile pic" />
    <p>{userData.name}</p>
    
  </div>
  </div>
  
  </>
}

export default Profile