import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { MantineProvider } from '@mantine/core'
import { Notifications } from '@mantine/notifications'
import '@mantine/core/styles.css';
import '@mantine/notifications/styles.css';
import '@mantine/dates/styles.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Response from './components/Response.jsx'
import { AuthtProvider } from './context/AuthContext.jsx'
import { QuestionProvider } from './context/QuestionContext.jsx'
import { ResponseProvider } from './context/ResponseContext.jsx'
import MyQuestionList from './pages/MyQuestionList.jsx'
import MyResponseList from './pages/MyResponseList.jsx'

createRoot(document.getElementById('root')).render(
  // <StrictMode>
  <AuthtProvider>
    <ResponseProvider>
      <QuestionProvider>
        <MantineProvider defaultColorScheme="light">
          <Notifications position='top-center' />
          <BrowserRouter>

            <Routes>
              <Route path='/' element={<App />} >
                <Route index='/home' element={<Home />}></Route>
                <Route path='/home' element={<Home />}></Route>
                <Route path='/question' element={<MyQuestionList/>}></Route>
                <Route path='/response' element={<MyResponseList/>}></Route>
              </Route>
            </Routes>
          </BrowserRouter>
        </MantineProvider>
      </QuestionProvider>
    </ResponseProvider>
  </AuthtProvider>
  // </StrictMode>,
)
