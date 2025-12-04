import React from 'react'
import { collection,getDocs } from 'firebase/firestore'
import { useState, useEffect} from 'react'
import { db } from '../firebase'
import { BadgePlus,MessageSquareMore,User,ArrowLeft,SunMoon, Loader2Icon,Search } from 'lucide-react';
import ProfilePanel from './ProfilePanel';
import { useAuth } from './AuthWrapper';
import UserCard from './UserCard';

function ChatPanel() {
    const [users,setUser]= useState([]);
    const [isLoading,setLoading]= useState(true);
    const [showProfile,setShowProfile]= useState(false);
    const {userData,toggleTheme,theme}=useAuth();
    const [searchQuery, setSearchQuery]= useState("");


    useEffect(()=> {
        const getUser= async ()=>{
            const data = await getDocs(collection(db,'users'));
            // console.log('data', data);
            const arrayOfUser = data.docs.map((docs)=>{ return { userData: docs.data(), id: docs.id}})
            // console.log(arrayOfUser);
            setUser(arrayOfUser);
            setLoading(false);
        }
        getUser();

    }, [])
    
    function profileHandler(){
        setShowProfile(true);
    }
    const onBack = ()=>{
        setShowProfile(false);
    }

    // used for searching the user in chatpanel
    let filterdUsers = users;
    
    if (searchQuery) {
        // filter chats based on search query
        filterdUsers = users.filter((user) =>
            user.userData.name?.toLowerCase()?.includes(searchQuery?.toLowerCase())
        );
    }

    if(showProfile){
        return <>
        <ProfilePanel onBack={onBack}/>
        </>
    }

            
  return (
    <>
    <div className='flex flex-col h-screen w-[30vw] '>
  {/* top bar - fixed height */}
  <div className='flex items-center justify-between bg-[#25D366] h-16 px-4 py-2 flex-shrink-0 w-full'>
    {/* Left side - Profile */}
    <div className='flex items-center w-full '>
        {users.length > 0 && (
        <button 
            onClick={profileHandler}
            className='focus:outline-none cursor-pointer'
        >
            <img
            src={userData.profile_pic || '/default-avatar.png'}
            alt="Profile"
            className="rounded-full h-14 border-2 border-black"
            />
        </button>
        )}
    </div>

        {/* Right side - Icons */}
        <div className='flex items-center gap-4 w-[50%] ml-20'>
        <button className='hover:text-white'>
        <SunMoon  />
        </button>
           
            <button className='text-black hover:text-gray-200 focus:outline-none cursor-pointer'>
            <MessageSquareMore className='h-10' />
            </button>
            <button className='text-black hover:text-gray-200 focus:outline-none cursor-pointer' onClick={profileHandler}>
            <User className='h-10' />
            </button>
        </div>
    </div>

  {/* chat list - flex-grow to take remaining space */}
  {isLoading ? (
    <div className='flex justify-center items-center flex-grow'>
      <Loader2Icon className='animate-spin h-10 w-10'/>
    </div>
  ) : (
    <div className='flex flex-col flex-grow overflow-hidden'>
      {/* Search bar */}
      <div className='border-b border-gray-300 flex items-center p-2 mx-2 w-30vw'>
        <Search className='text-xl'/>
        <input 
          type="text" 
          className='focus:outline-none w-full px-3 py-2 rounded-[5px]' 
          placeholder='Search for user'
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
      
      {/* User list - scrollable area */}
      <div className='flex flex-col gap-2 p-2 overflow-y-auto flex-grow'>
        {filterdUsers.map((user) => (
          <UserCard key={user.id} Object={user}/>
        ))}
      </div>
    </div>
  )}
</div>
  
    </>
    
  );
    }


export default ChatPanel