import { Routes, Route } from "react-router"
import { useState } from "react"

import NavBar from "./components/NavBar"

import HomePage from "./pages/home/HomePage"
import Login from "./pages/auth/Login"
import Register from "./pages/auth/Register"
import Profile from "./pages/user/Profile"
import PredictionWeek from "./pages/predictions/PredictionWeek"

import CreateGroup from "./components/group/CreateGroup"
import MyGroups from "./pages/group/MyGroups"
import GroupDetail from "./pages/group/GroupDetail"
import UserProfile from "./pages/user/UserProfile"
import type { User } from "./types/User"
import Fixture from "./pages/fixture/Fixture"
import LeaderboardPage from "./pages/leaderboard/LeaderboardPage"
import TablesPage from "./pages/tables/TablesPage"


function App() {
  const [tokenStatus, setTokenStatus] = useState(() => {
    return localStorage.getItem("token") !== null;
  });

  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [matchweek, setMatchweek] = useState(1); // TODO CHANGE default to current week




  return (
    <>

      <NavBar loggedIn={tokenStatus} setTokenStatus={setTokenStatus} user={currentUser} />
      <Routes>
        <Route path="/" element={<HomePage />}></Route>

        <Route path="/predictions" element={<PredictionWeek matchweek={matchweek} setMatchweek={setMatchweek} />}></Route>
        <Route path="/fixture/:fixture_id" element={<Fixture />}></Route>

        <Route path="/login" element={<Login setTokenStatus={setTokenStatus} setCurrentUser={setCurrentUser} />}></Route>
        <Route path="/register" element={<Register setTokenStatus={setTokenStatus} setCurrentUser={setCurrentUser} />}></Route>

        <Route path="/profile/me" element={<Profile />}></Route>
        <Route path="/users/:user_id" element={<UserProfile />}></Route>

        <Route path="/leaderboard" element={<LeaderboardPage />}></Route>

        <Route path="/tables" element={<TablesPage />}></Route>


        <Route path="/group/new" element={<CreateGroup />}></Route>
        <Route path="/groups/me" element={<MyGroups />}></Route>
        <Route path="/groups/:id" element={<GroupDetail />}></Route>
      </Routes>
    </>
  )
}

export default App
