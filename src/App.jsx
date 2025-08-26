import { Route, Routes } from 'react-router-dom'

import Home from './routes/home/home.route'
import Auth from './routes/auth/auth.route'
import Cart from './routes/cart/cart.route'
import NavigationBar from './components/navigation-bar/navigation-bar.component'

import './App.scss'
import Footer from './components/footer/footer.component'

function App() {
  return (
    <>
      <NavigationBar />
      <Routes>
        <Route index Component={Home} />
        <Route path='/auth' Component={Auth} />
        <Route path='/cart' Component={Cart} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
