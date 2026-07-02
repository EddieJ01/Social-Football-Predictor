import { Routes, Route } from "react-router"

import Fixture from "./pages/Fixture"
import HomePage from "./pages/HomePage"

function App() {

  return (
    <Routes>
      <Route path="/" element={<HomePage />}></Route>
      <Route path="/predict" element={<Fixture fixtureId={1} />}></Route>
    </Routes>
  )
}

export default App
