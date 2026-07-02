import Fixture from "./pages/Fixture"
import { TestLogin } from "./pages/TestLogin"


function App() {

  return (
    <>
      <TestLogin />
      <Fixture fixtureId={1} />
    </>
  )
}

export default App
