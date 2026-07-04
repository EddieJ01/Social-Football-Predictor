import { Routes, Route } from "react-router"
import { useState } from "react"

import NavBar from "./components/NavBar"
import Fixture from "./pages/Fixture"
import HomePage from "./pages/HomePage"
import Login from "./pages/Login"
import Register from "./pages/Register"

function App() {
  const [tokenStatus, setTokenStatus] = useState(false);
 

  return (
    <>

      <NavBar loggedIn={tokenStatus} setTokenStatus={setTokenStatus}/>
      <Routes>
        <Route path="/" element={<HomePage />}></Route>
        <Route path="/predict" element={<Fixture fixtureId={1} />}></Route>
        <Route path="/login" element={<Login setTokenStatus={setTokenStatus} />}></Route>
        <Route path="/register" element={<Register setTokenStatus={setTokenStatus} />}></Route>
        <Route path="/profile" element={<h1>Welcome User - You are logged in!</h1>}></Route>
      </Routes>
    </>
  )
}

export default App
