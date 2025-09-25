import React from "react";

const deliverysection = () => {
  return (
    <>
      <div className="container-fluid py-5" style={{ backgroundColor: "#f6f8fc" }}>
        <div className="row text-center">
          <div className="col-md-4">
            <i
              className=" fa-solid fa-truck-fast"
              style={{ fontSize: "3.5rem", color: "#000"}}
            ></i>
            <h5 className="mt-3">Free Delivery</h5>
            <p className="text-muted">Lorem ipsum dolor sit amet.</p>
          </div>
          <div className="col-md-4">
            <i
              className="fa-solid fa-headset"
              style={{ fontSize: "3.5rem", color: "#000" }}
            ></i>
            <h5 className="mt-3">Support 24/7</h5>
            <p className="text-muted">Lorem ipsum dolor sit amet.</p>
          </div>
          <div className="col-md-4">
            <i
              className="fa-regular fa-circle-check"
              style={{ fontSize: "3.5rem", color: "#000" }}
            ></i>
            <h5 className="mt-3">100% Authentic</h5>
            <p className="text-muted">Lorem ipsum dolor sit amet.</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default deliverysection;
