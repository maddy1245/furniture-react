import React from "react";

import Img1 from '/action.png'

const Action = () => {
  return (
    <>
      <div
        className="container-fluid py-5 " id="contact"
        style={{ backgroundColor: "#f6f8fc" ,display:'flex', justifyContent:'center', alignItems:'center',flexDirection:'column'}}
      >
        
                <h2 className="text-center " style={{fontWeight:'bolder'}}>Join Our Mailing List</h2>
                <p className="text-center mb-4"> Sign up to receive inspiration, product updates, and special offers from our team. </p>
                <img src={Img1} alt="" />
      </div>
    </>
  );
};

export default Action;
