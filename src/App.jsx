import { Route, Routes } from 'react-router-dom'

import Home from './routes/home/home.route'
import Auth from './routes/auth/auth.route'

import './App.scss'

function App() {
  return (
    <Routes>
      <Route index Component={Home} />
      <Route path='/auth' Component={Auth} />
    </Routes>
  )
}

export default App
