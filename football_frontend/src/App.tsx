import { Routes, Route } from "react-router"

import Fixture from "./pages/Fixture"
import HomePage from "./pages/HomePage"
import Login from "./pages/Login"
import Register from "./pages/Register"

function App() {

  return (
    <Routes>
      <Route path="/" element={<HomePage />}></Route>
      <Route path="/predict" element={<Fixture fixtureId={1} />}></Route>
      <Route path="/login" element={<Login />}></Route>
      <Route path="/register" element={<Register />}></Route>
    </Routes>
  )
}

export default App
