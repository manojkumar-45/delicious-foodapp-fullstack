import React from 'react'
import './Services.css'
import fast from "../../assets/fast.jpg";
import supports from "../../assets/supports.jpg";
import catering from "../../assets/catering.jpg";



const Services = () => {
  return (
   <div className='contain' id='services'>
    <h2>Our Services</h2>
    <div className='services'>
       
            
          <div className='services-left'>
              <img src={fast} alt="" />
              <h3>Fast Delivery</h3>
              <p>15 mins Assured Delivery</p>
          </div>
          <div className='services-center'>
              <img src={catering} alt="" />
              <h3>Catering Services</h3>
              <p>Best Catering for events and bulk orders</p>
          </div>
          <div className='services-right'>
              <img src={supports} alt="" />
              <h3>24/7 Support</h3>
              <p>Customer support for resolve issues</p>
       
        </div>
    </div>
   </div>
  )
}

export default Services