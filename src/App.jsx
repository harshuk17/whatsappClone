import { Route,Routes } from "react-router-dom"
import Login from "./components/Login"
import ChatWindow from "./components/ChatWindow"
import Profile from "./components/Profile"
import Home from "./components/Home"
import PageNotFound from "./components/PageNotFound"
import ProtectedRoute from "./components/ProtectedRoute"
import { useState } from "react"
import ChatPanel from "./components/ChatPanel"

function App() {
  const [isLoggedIn,setIsLoggedIn]= useState(false)
  return (
    <>
    {/* <h1>WA clone</h1> */}
      <Routes>
        <Route path="/" element={<ProtectedRoute ><Home></Home></ProtectedRoute>}></Route>
        <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn}></Login>}></Route>
        <Route path="/home" element={<ProtectedRoute ><Home></Home></ProtectedRoute>}></Route>
        <Route path="/:chatID" element={<ProtectedRoute ><Home></Home></ProtectedRoute>}></Route>
        <Route path='/ChatPanel' element={<ChatPanel></ChatPanel>}></Route>
        <Route path="*" element={<PageNotFound></PageNotFound>}></Route>
      </Routes>
      {/* <h1 className="text-red-800 text-2xl">hello from tailwind</h1> */}
    </>
  )
}

export default App
