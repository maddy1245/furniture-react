import { useState } from 'react'
import Navbar from '../reuseable/navbar.jsx'
import Slider from '../reuseable/slider.jsx'
import Delivery from '../reuseable/deliverysection.jsx'
import Collection from '../reuseable/collectionSection.jsx'
import Section from '../reuseable/imageSection.jsx'
import Category from '../reuseable/categorySection.jsx'
import Footer from '../reuseable/footer.jsx'
import Img1 from '/img1.png';
import Action from '../reuseable/callToAction.jsx'
// import Card from './components/reuseable/cards.jsx'
// import Location from './components/reuseable/Location.jsx'
import Api from '../reuseable/ApiCards.jsx'

const Home = () => {
  return (
    <>
     {/* <Navbar/> */}
    <Slider />
    <Delivery/>
    <Collection/>
    <Section heading={'Beautify Your Space'} img={Img1} text={'Do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim vzxeniam, quis nostrud exercitation ullamco laboris.'}/>
    <Category/>
    {/* <Card/> */}
    <Api/>
    <Action/>
    <Footer/>
    
    </>
  )
}

export default Home