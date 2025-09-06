import { Navigate, Route, Routes } from 'react-router-dom'

import Home from './routes/home/home.route'
import Auth from './routes/auth/auth.route'
import Cart from './routes/cart/cart.route'
import NavigationBar from './components/navigation-bar/navigation-bar.component'
import Footer from './components/footer/footer.component'
import Checkout from './routes/checkout/checkout'
import About from './routes/about/about.route'
import Contact from './routes/contact/contact.route'

import Signin from './components/signin/signin.component'
import Signup from './components/signup/signup.component'
import Product from './routes/product/product.route'

import './App.scss'
import Shop from './routes/shop/shop.route'

function App() {
  return (
    <>
      <NavigationBar />
      <Routes>
        <Route index element={<Navigate to='/home' replace />} />
        <Route path='/home' element={<Home />} />
        <Route path='/auth' element={<Auth />} />
        <Route path='/shop' element={<Shop />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/checkout' element={<Checkout />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact-us' element={<Contact />} />
        <Route path='/signin' element={<Signin />} />
        <Route path='/signup' element={<Signup />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
