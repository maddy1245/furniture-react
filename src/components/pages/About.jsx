import React from 'react'
import Navbar from '../reuseable/navbar.jsx'
import Footer from '../reuseable/footer.jsx'
import Banner from '../reuseable/banner.jsx'
import Team from '../reuseable/OurTeamSlider.jsx'

import Img from '/about.jpg';
import Section from '../reuseable/imageSection.jsx'

const About = () => {
  return (
    <>
    {/* <Navbar/> */}
    <Banner text={'About Us'}/>
    
    <Section heading={'Furniture to love now & forever'} img={Img} text={'We create unique furniture that improves the new ways in which people live, work and play. For more than 25 years, we have collaborated with the world’s best designers to create furniture renowned for its modularity, functionality, and uncompromising quality. Through Danish creativity and craftsmanship, we elevate spaces with timeless iconic design that bring joy and inspiration.'}/>
    <Team/>
    <Footer/>
    </>
  )
}

export default About    