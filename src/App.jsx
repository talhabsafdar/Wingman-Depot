import { Route, Routes } from 'react-router-dom'

import Home from './routes/home/home.route'
import Auth from './routes/auth/auth.route'
import Cart from './routes/cart/cart.route'
import NavigationBar from './components/navigation-bar/navigation-bar.component'
import Footer from './components/footer/footer.component'
import Checkout from './routes/checkout/checkout'
import About from './routes/about/about.route'
import Contact from './routes/contact/contact.route'

import './App.scss'
import Signin from './components/signin/signin.component'
import Signup from './components/signup/signup.component'
import Product from './routes/product/product.route'


function App() {
  return (
    <>
      <NavigationBar />
      <Routes>
        <Route index Component={Home} />
        <Route path='/auth' Component={Auth} />
        <Route path='/cart' Component={Cart} />
        <Route path='/checkout' Component={Checkout} />
        <Route path='/about' Component={About} />
        <Route path='/contact-us' Component={Contact} />
        <Route path='/signin' Component={Signin} />
        <Route path='/signup' Component={Signup} />
        <Route path='/product' Component={Product} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
