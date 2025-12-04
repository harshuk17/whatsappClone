import React, { useState } from 'react'
import { ArrowLeft, Check } from 'lucide-react';
import { useAuth } from './AuthWrapper';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';


function ProfilePanel(props) {
    // const users= props.users;
    // console.log("user in profile panel", users);
    const {userData, updateName, updateStats}= useAuth();
    const navigate = useNavigate();

    // console.log("name inside the profile component",userData.name);
    
  const { logout,updatePhoto,isUploading,error } = useAuth();

  //  implementing states for profile panel
  const [name,setName]=useState(userData?.name || '');
  const [stats,setStats]=useState(userData?.stats || '');
  // const [field,setField]=useState('');
  useEffect(() => {
    setName(userData?.name || '');
    setStats(userData?.stats || '');
  }, [userData]);

  return (
  <> <div className='h-screen w-full'>

       <div className='h-screen w-full  flex p-[10px] gap-3 font-semibold '>
                     <div>
                     <button onClick={props.onBack}> 
                     <ArrowLeft />
                 </button>
                     </div>
                 <p>Profile</p>
        </div>
        <div className='-translate-y-[85vh] flex flex-col justify-center items-center w-full'>
              <img src={userData.profile_pic} alt="profile pic" className='rounded-full mb-[10px] w-[40%]'/>
              <input type="file"
              accept='image/png, image/gif, image/jpeg'
              onChange={(e)=>{
                updatePhoto(e.target.files?.[0]);
              }}
              className='hidden'
              />
              {isUploading && <div>...Loading</div>}
              {error && <div className='text-red-800'>...error</div>}
              <div className='flex flex-col gap-1 border border-gray-200 shadow-md px-5 mt-5 w-full py-2 '>
              <label className='text-rich-green'>Name:</label>
                <div className='flex gap-5 '>
                  <input type="text" 
                    value={name}
                    onChange={(e)=>{
                      setName(e.target.value)
                    }}
                    className='focus:outline-none w-full'
                    />
                  <button onClick={()=>{updateName(name)}}   onKeyDown={(e)=>{
                if(e.key==="Enter"){
                  updateName(name);
                }
              }}  >
                      <Check className='text-blue-600 '/>
                  </button>
                </div>
              </div>
              <div className='flex flex-col gap-2 border border-gray-200 shadow-md px-5 p-2 mt-10 w-full'>
              <label className='text-rich-green'>Status:</label>
                <div className='flex gap-5'>
                 <input type="text" className='focus:outline-none rounded w-full p-1' placeholder='Enter your Status' 
                    value={stats} 
                    onChange={
                      (e)=>{
                        setStats(e.target.value);
                      }
                    }
                />
                 <button onClick={()=>{updateStats(stats)}}>
                  <Check className='text-blue-600'/>
                 </button>
                </div>
              </div>
              
            <button onClick={logout} className=' px-4 py-3 rounded-[10px] text-white bg-[#25D366] hover:bg-[#228B22] w-[50%] mt-[15%] '>Logout</button>
         </div>
  </div>
  </>
  )
}

export default ProfilePanel