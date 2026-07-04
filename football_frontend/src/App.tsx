import { Routes, Route } from "react-router"
import { useState } from "react"

import NavBar from "./components/NavBar"
import Fixture from "./pages/Fixture"
import HomePage from "./pages/HomePage"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Profile from "./pages/user/Profile"

function App() {
  const [tokenStatus, setTokenStatus] = useState(() => {
    return localStorage.getItem("token") !== null;
  });
 

  return (
    <>

      <NavBar loggedIn={tokenStatus} setTokenStatus={setTokenStatus}/>
      <Routes>
        <Route path="/" element={<HomePage />}></Route>
        <Route path="/predict" element={<Fixture fixtureId={1} />}></Route>
        <Route path="/login" element={<Login setTokenStatus={setTokenStatus} />}></Route>
        <Route path="/register" element={<Register setTokenStatus={setTokenStatus} />}></Route>
        <Route path="/profile" element={<Profile />}></Route>
      </Routes>
    </>
  )
}

export default App
