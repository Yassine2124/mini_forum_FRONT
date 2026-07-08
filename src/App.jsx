import { Alert, Box, Button, Container, Grid, Stack } from "@mantine/core"
import Header from "./components/Header"
import Navbar from "./components/Navbar"
import Question from "./components/Question"
import { data } from "./data"
import Response from "./components/Response"
import Home from "./pages/Home"
import { Outlet } from "react-router-dom"
import { useMediaQuery } from "@mantine/hooks"
import { useAuth } from "./context/AuthContext"
import { useEffect } from "react"
import { UserApi } from "./api/UserApi"

function App() {
  const mobile = useMediaQuery('(max-width:768px)')
  const { user, setUser, token, setToken } = useAuth()
  useEffect(() => {
    UserApi.currentUser().then((response) => {
      setUser(response.data.data.user)
    }).catch((error) => {
      const { response } = error
      if (response.status === 401 || response.status === 400) {
        setUser({})
        setToken(null)
      }
    })
  }, [])

  return (
    <>
      <Header token={token} user={user} setToken={setToken} setUser={setUser} />
      <main style={{ display: 'flex', gap: '55px', alignItems: 'center', height: 'calc(100vh - 85px)', overflow: 'auto' }}>
        <div style={{ display: mobile ? 'none' : 'block' }}>
          <Navbar />
        </div>
        <Outlet />
      </main>


    </>
  )
}

export default App
