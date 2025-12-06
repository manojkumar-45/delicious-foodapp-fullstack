import React, { useContext } from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets'
import { Link } from 'react-router-dom'
import { StoreContext } from '../../Context/StoreContext'

const Navbar = ({ setShowLogin }) => {
  const { cartItems } = useContext(StoreContext)


  const cartCount = Object.values(cartItems).reduce((a, b) => a + b, 0)

  return (
    <div className='navbar'>
      <Link to='/'><img src={assets.logo} className='logo' alt="logo" /></Link>
      
      <ul className="navbar-menu">
        <Link to='/'>Home</Link>
        <a href='#explore-menu'>Menu</a>
        <a href='#services'>Services</a>
        <a href='#footer'>Contact Us</a>
      </ul>

      <div className='navbar-right'>
        <div className='navbar-search-icon'>
          <Link to='/cart'>
            <img src={assets.basket_icons} alt="cart" />
          </Link>
          {/* {cartCount > 0 && <div className='dot'></div>} */}
          {cartCount > 0 && <div className='dot'>{cartCount}</div>}

        </div>
        <button onClick={() => setShowLogin(true)}>Sign in</button>
      </div>
    </div>
  )
}

export default Navbar
