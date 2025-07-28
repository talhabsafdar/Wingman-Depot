import { Route, Routes } from 'react-router-dom'

import Home from './routes/home/home.route'
import Auth from './routes/auth/auth.route'
import NavigationBar from './components/navigation-bar/navigation-bar.component'

import './App.scss'

function App() {
  return (
    <>
      <NavigationBar />
      <Routes>
        <Route index Component={Home} />
        <Route path='/auth' Component={Auth} />
      </Routes>
    </>
  )
}

export default App
