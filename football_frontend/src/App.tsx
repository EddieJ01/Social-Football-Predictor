import { Routes, Route } from "react-router"
import { useEffect, useState } from "react"

import NavBar from "./components/navbar/NavBar"
import CreateGroup from "./components/group/CreateGroup"
import LoadingScreen from "./components/ux/LoadingScreen"

import HomePage from "./pages/home/HomePage"
import Login from "./pages/auth/Login"
import Register from "./pages/auth/Register"
import Profile from "./pages/user/Profile"
import PredictionWeek from "./pages/predictions/PredictionWeek"
import MyGroups from "./pages/group/MyGroups"
import GroupDetail from "./pages/group/GroupDetail"
import UserProfile from "./pages/user/UserProfile"
import LeaderboardPage from "./pages/leaderboard/LeaderboardPage"
import TablesPage from "./pages/tables/TablesPage"
import Fixture from "./pages/fixture/Fixture"
import ResetPassword from "./pages/auth/password/ResetPassword"
import ForgotPassword from "./pages/auth/password/ForgotPassword"

import { getCurrentUser } from "./api/userService"

import type { User } from "./types/User"
import ErrorMessageCard from "./components/error/ErrorMessageCard"
import { getCurrentMatchweek } from "./api/utilsService"


function App() {


  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [matchweek, setMatchweek] = useState(1); // TODO CHANGE default to current week

  const [error, setError] = useState<string | null>(null);
  const [userLoading, setUserLoading] = useState(true)

  useEffect(() => {
    // check token exists before attempting a get user call
    const token = localStorage.getItem("token");
    if (!token) {
      setUserLoading(false);
      return;
    }

    getCurrentUser()
      .then((user) => {
        setCurrentUser(user)
      }).catch((err: Error) => {
        // remove expired token
        localStorage.removeItem("token")
        setCurrentUser(null)
        setError(err.message)
      }).finally(() => {
        setUserLoading(false)
      });

    getCurrentMatchweek()
        .then((matchweek) => {
            setMatchweek(matchweek)
    }).catch((err: Error) => {
        console.log(err.message)
        setError(err.message)
    });
  }, [])

  if (error) return <ErrorMessageCard message={error} />
  if (userLoading && currentUser) return <LoadingScreen />


  return (
    <>
      <NavBar currentUser={currentUser} setCurrentUser={setCurrentUser} />
      <Routes>
        <Route path="/" element={<HomePage currentUser={currentUser} />}></Route>

        <Route path="/predictions" element={<PredictionWeek matchweek={matchweek} setMatchweek={setMatchweek} />}></Route>
        <Route path="/fixture/:fixture_id" element={<Fixture />}></Route>

        <Route path="/login" element={<Login setCurrentUser={setCurrentUser} />}></Route>
        <Route path="/register" element={<Register setCurrentUser={setCurrentUser} />}></Route>
        <Route path="/reset-password" element={<ResetPassword />}></Route>
        <Route path="/forgot-password" element={<ForgotPassword />}></Route>


        <Route path="/profile/me" element={<Profile />}></Route>
        <Route path="/users/:user_id" element={<UserProfile />}></Route>

        <Route path="/leaderboard" element={<LeaderboardPage />}></Route>

        <Route path="/tables" element={<TablesPage />}></Route>


        <Route path="/group/new" element={<CreateGroup />}></Route>
        <Route path="/groups/me" element={<MyGroups />}></Route>
        <Route path="/groups/:id" element={<GroupDetail currentUser={currentUser} setCurrentUser={setCurrentUser} />}></Route>
      </Routes>
    </>
  )
}

export default App
