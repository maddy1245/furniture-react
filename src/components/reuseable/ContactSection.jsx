import React from 'react'

const ContactSection = () => {
  return (
    <>
    
                 <div className="container-fluid py-5" style={{ backgroundColor: "#f6f8fc" }}>
                <h2 className="text-center " style={{fontWeight:'bolder'}}>Have a Question? Contact Us</h2>
        <div className="row text-center" style={{marginTop:'80px'}}>
          <div className="col-md-4">
            <i
              className=" fa-solid fa-envelope"
              style={{ fontSize: "3.5rem", color: "#000"}}
            ></i>
            <h5 className="mt-3">Email</h5>
            <p className="text-muted">Mahadurrehman0@gmail.com</p>
          </div>
          <div className="col-md-4">
            <i
              className="fa-solid fa-phone"
              style={{ fontSize: "3.5rem", color: "#000" }}
            ></i>
            <h5 className="mt-3">Phone Number</h5>
            <p className="text-muted">+92 317 2339362</p>
          </div>
          <div className="col-md-4">
            <i
              className="fa-solid fa-location-dot"
              style={{ fontSize: "3.5rem", color: "#000" }}
            ></i>
            <h5 className="mt-3">Our Office</h5>
            <p className="text-muted">Shah Faisal Colony , Karachi</p>
          </div>
        </div>
      </div>
    </>
  )
}

export default ContactSection