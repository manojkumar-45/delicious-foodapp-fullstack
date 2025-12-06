import React from 'react'
import './Header.css'


const Header = () => {
  return (
    <div className='header'>
        <div className='header-contents'>
            <h2>Your cravings, our creations</h2>
            <p>Happiness wrapped in every bite</p>
            <a href="#explore-menu"><button>View Menu</button></a>
        </div>
    </div>
  )
}

export default Header