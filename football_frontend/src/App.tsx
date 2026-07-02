import Fixture from "./pages/Fixture"
import NavBar from "./components/NavBar"
import { TestLogin } from "./pages/TestLogin"


function App() {

  return (
    <>
      <NavBar />
      <TestLogin />
      <Fixture fixtureId={1} />
    </>
  )
}

export default App
