import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { MessageSquareText, Plus,SendHorizontal } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from './AuthWrapper';
import { getDoc,doc, onSnapshot,setDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { updateDoc, arrayUnion } from 'firebase/firestore';


function ChatWindow() {
  const {userData}= useAuth();
  const params= useParams();
  const { chatID } = useParams();
  const receiverId=chatID;  // console.log("chatID:", chatID);
  const [secondUser,setSecondUser]= useState(null);
  const [msg, setMsg]= useState("");
  const [msgList,setMsgList]=useState([]);

  // console.log("receiver ID", receiverId)

    // making chat id 
    const chatingID= 
    userData?.id > receiverId
    ? `${userData.id}-${receiverId}`
    : `${receiverId}-${userData.id}`;


  const handleSendMsg = async () => {
    if (msg) {
      // date
      // console.log(msg);
      const date = new Date();
      const timeStamp = date.toLocaleString("en-US", {
        hour: "numeric",
        minute: "numeric",
        hour12: true,
      });


      // start chat with user 
      if (msgList?.length === 0) {

        await setDoc(doc(db, "user-chats", chatingID), {
          chatingID: chatingID,
          messages: [
            {
              text: msg,
              time: timeStamp,
              sender: userData.id,
              receiver: receiverId,
            },
          ],
        });
      } else {
        // update in the message list
        await updateDoc(doc(db, "user-chats", chatingID), {
          chatingID: chatingID,
          // arrayUnion is used here to append to last message to the array list.
          messages: arrayUnion({
            text: msg,
            time: timeStamp,
            sender: userData.id,
            receiver: receiverId,
          }),
        });
      }
      setMsg("");
    }
  }



  useEffect(()=>{
    // request data fetch 
    const getUser = async () =>{
      const docRef = doc(db,'users', receiverId);
      const docSnap = await getDoc(docRef);
      console.log("hello inside second user")
      if(docSnap.exists()){
        // console.log('second user', docSnap.data());
        setSecondUser(docSnap.data());
      }
    };
    getUser();

    const msgUnsubscribe = onSnapshot(doc(db,"user-chats", chatingID), (doc)=>{
      setMsgList(doc.data()?.messages || []);
    });

  }, [receiverId]);
  
  

  return (
    <>
      {chatID ? (
        <section className='flex flex-col h-screen w-full overflow-hidden'>
          <div className='h-full w-full bg-[#c78c48] flex flex-col overflow-hidden'>
            {/* Top bar */}
            <div className='h-16 bg-white flex items-center p-2 gap-2 flex-shrink-0'>
              <img 
                src={secondUser?.photoURL} 
                alt="Profile_Pic" 
                className='rounded-full h-10 w-10 object-cover'
              />
              
              <div>
                <p className='font-medium'>{secondUser?.displayName}</p>
                {secondUser?.lastSeen && (
                  <p className='text-xs text-gray-600'>Last seen: {secondUser?.lastSeen}</p>
                )}
              </div>
            </div>
            
            {/* Message list */}
            <div className='flex-grow overflow-y-auto p-4 w-full'
            style={{
              backgroundColor: "#e5ddd5",
              backgroundImage: `
                linear-gradient(rgba(229,221,213,0.8), rgba(229,221,213,0.8)),
                url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23000000' fill-opacity='0.05' fill-rule='evenodd'/%3E%3C/svg%3E")
              `
            }}>
              {msgList?.map((m, index) => (
                <div 
                  key={index}
                  className={`bg-white w-fit rounded-md p-3 shadow-sm max-w-[80%] break-words 
                            ${m.sender === userData.id ? 
                              'ml-auto bg-blue-100' : 
                              'mr-auto bg-gray-100'
                            } mb-3`}
                >
                  <p className='text-gray-800'>{m?.text}</p>
                  <p className="text-xs text-gray-500 text-end mt-1">{m?.time}</p>
                </div>
              ))}
            </div>
            
            {/* Input area */}
            <div className='flex items-center p-3 h-16 w-full bg-white flex-shrink-0'>
              <Plus className='h-6 w-6 text-gray-500' />
              <input 
                type="text" 
                className='flex-grow mx-3 px-3 py-2 rounded-full bg-gray-100 focus:outline-none ' 
                placeholder='Type a message...'
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSendMsg()}
              />
              <button 
                onClick={handleSendMsg}
                className='p-2 rounded-full hover:bg-gray-100 focus:outline-none'
              >
                <SendHorizontal className='h-6 w-6 text-blue-500' />
              </button>
            </div>
          </div>
        </section>
      ) : (
        <div className="flex flex-col justify-center items-center w-full h-full gap-5 bg-gray-50">
          <MessageSquareText className="w-16 h-16 text-gray-300" />
          <p className="text-gray-500 text-center">
            Select contact for<br />
            starting the chat
          </p>
        </div>
      )}
    </>
  );
}

export default ChatWindow;
