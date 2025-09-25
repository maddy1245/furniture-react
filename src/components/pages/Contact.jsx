import React from 'react'
import Navbar from '../reuseable/navbar.jsx'
import Footer from '../reuseable/footer.jsx'
import Banner from '../reuseable/banner.jsx'
import ContactSection from '../reuseable/ContactSection.jsx'
import FormSection from '../reuseable/form.jsx'

const Contact = () => {
  return (
    <>
    {/* <Navbar/> */}
    <Banner text={'Contact Us'}/>
    <ContactSection/>
    <FormSection/>
    <Footer/>
    </>
  )
}

export default Contact