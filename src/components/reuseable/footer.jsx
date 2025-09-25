import React from "react";
import Img1 from "/ft-1.jpg";
import Img2 from "/ft-2.jpg";
import Img3 from "/ft-3.jpg";
import Img4 from "/ft-4.jpg";

const Footer = () => {
  return (
    <footer
      className="container-fluid py-5"
      style={{
        backgroundColor: "#03344f",
        color: "#fff",
        padding: "50px 10%",
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          gap: "30px",
        }}
      >
        {/* Left Section - 30% */}
        <div style={{ flex: "1 1 30%", minWidth: "250px" }}>
          <h4 style={{ fontWeight: "bolder" }}>Beauty Care</h4>
          <p style={{ lineHeight: "1.7", margin: "20px 0" }}>
            Do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
            enim ad minim veniam, quis nostrud exercitation ullamco laboris.
          </p>
          <h4 style={{ fontWeight: "bolder" }}>Follow Us</h4>
        </div>

        {/* Right Section - 70% */}
        <div style={{ flex: "1 1 65%", minWidth: "300px" }}>
          <h4 style={{ fontWeight: "bolder", marginBottom: "20px" }}>
            Instagram Shop
          </h4>
          <div
            style={{
              display: "flex",
              gap: "15px",
              flexWrap: "wrap",
              justifyContent: "flex-start",
            }}
          >
            <img
              src={Img1}
              alt="Insta1"
              style={{ width: "170px" }}
            />
            <img
              src={Img2}
              alt="Insta2"
              style={{ width: "170px" }}
            />
            <img
              src={Img3}
              alt="Insta3"
              style={{ width: "170px" }}
            />
            <img
              src={Img4}
              alt="Insta4"
              style={{ width: "170px" }}
            />
          </div>
        </div>
      </div>
      
      <div style={{marginTop:'100px',marginBottom:'-30px' ,textAlign:'center'}}> &copy; 2025 <a href="https://www.linkedin.com/in/mahad-ur-rehman/" style={{color: 'white',textDecoration:'none'}}>Mahad Ur Rehman</a> . All Rights Reserved </div>
    </footer>
  );
};

export default Footer;
