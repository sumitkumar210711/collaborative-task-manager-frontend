import Login from './Pages/Login'
import Register from './Pages/Register';

import type { JSX } from 'react'
import {BrowserRouter as Router} from 'react-router-dom';
import {Route, Routes} from 'react-router-dom';
import "react-toastify/dist/ReactToastify.css";
import Profile from './Pages/Profile/UserProfile';
import Dashboard from './Pages/Dashboard/Dashboard';
import Tasks from './Pages/Tasks/Tasks';
import ProtectedUserLayouts from './components/ProtectedUserLayouts';



const App = (): JSX.Element => {

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      
      <Route element={<ProtectedUserLayouts />}>
        <Route
          path="/dashboard"
          element={ <Dashboard />}
        />


        <Route
          path="/profile"
          element={
          
              <Profile />
         
          }
        />

        <Route path='/tasks' element={<Tasks />} />


          </Route>
      </Routes>
    </Router>
  )
}

export default App
