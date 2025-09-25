import React from "react";
import { FaTrashAlt, FaChevronUp, FaChevronDown, FaCcVisa, FaCcMastercard } from "react-icons/fa";

const AddToCart = () => {
  const items = [
    {
      id: 1,
      name: "Italy Pizza",
      desc: "Extra cheese and toping",
      price: 681,
      img: "https://via.placeholder.com/60", // Replace with actual image if needed
    },
    {
      id: 2,
      name: "Combo Plate",
      desc: "Extra cheese and toping",
      price: 681,
      img: "https://via.placeholder.com/60",
    },
    {
      id: 3,
      name: "Spanish Rice",
      desc: "Extra garlllc",
      price: 681,
      img: "https://via.placeholder.com/60",
    },
  ];

  const subtotal = items.reduce((acc, item) => acc + item.price, 0);
  const shipping = 4;
  const total = subtotal + shipping;

  return (
    <div
      style={{
        display: "flex",
        padding: "40px",
        fontFamily: "sans-serif",
        justifyContent: "space-between",
      }}
    >
      {/* Left Side */}
      <div style={{ width: "60%" }}>
        <h4 style={{ fontWeight: "bold", marginBottom: "10px" }}>Shopping Continue</h4>
        <hr />
        <h5 style={{ marginTop: "20px" }}>Shopping cart</h5>
        <p style={{ color: "#666" }}>You have {items.length} item in your cart</p>

        {items.map((item) => (
          <div
            key={item.id}
            style={{
              display: "flex",
              alignItems: "center",
              background: "#fff",
              borderRadius: "12px",
              margin: "15px 0",
              padding: "15px",
              boxShadow: "0 0 5px rgba(0,0,0,0.1)",
            }}
          >
            <img
              src={item.img}
              alt={item.name}
              style={{
                width: "60px",
                height: "60px",
                borderRadius: "12px",
                marginRight: "15px",
              }}
            />
            <div style={{ flex: 1 }}>
              <h6 style={{ margin: "0", fontWeight: "bold" }}>{item.name}</h6>
              <p style={{ margin: "5px 0", fontSize: "14px", color: "#666" }}>{item.desc}</p>
            </div>
            <div style={{ display: "flex", alignItems: "center", marginRight: "20px" }}>
              <span style={{ fontSize: "18px", marginRight: "8px" }}>1</span>
              <div style={{ display: "flex", flexDirection: "column", gap: "3px", color: "#333" }}>
                <FaChevronUp />
                <FaChevronDown />
              </div>
            </div>
            <div style={{ width: "60px", fontWeight: "bold" }}>${item.price}</div>
            <FaTrashAlt style={{ color: "#333", cursor: "pointer", marginLeft: "15px" }} />
          </div>
        ))}
      </div>

      {/* Right Side */}
      <div
        style={{
          width: "35%",
          background: "#5a56e9",
          borderRadius: "20px",
          color: "#fff",
          padding: "30px",
        }}
      >
        <h5 style={{ fontWeight: "bold", marginBottom: "20px" }}>Card Details</h5>

        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
          <FaCcMastercard size={30} />
          <FaCcVisa size={30} />
          <div
            style={{
              backgroundColor: "#7676f1",
              padding: "8px 15px",
              borderRadius: "8px",
              fontSize: "14px",
            }}
          >
            See all
          </div>
        </div>

        <input
          placeholder="Name on card"
          style={{
            width: "100%",
            padding: "10px",
            borderRadius: "8px",
            border: "none",
            marginBottom: "10px",
          }}
        />
        <input
          placeholder="Card Number"
          style={{
            width: "100%",
            padding: "10px",
            borderRadius: "8px",
            border: "none",
            marginBottom: "10px",
          }}
        />

        <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
          <input
            placeholder="mm/yy"
            style={{
              flex: 1,
              padding: "10px",
              borderRadius: "8px",
              border: "none",
            }}
          />
          <input
            placeholder="CVV"
            style={{
              flex: 1,
              padding: "10px",
              borderRadius: "8px",
              border: "none",
            }}
          />
        </div>

        <div style={{ marginTop: "20px", fontSize: "14px" }}>
          <p style={{ display: "flex", justifyContent: "space-between" }}>
            <span>Subtotal</span> <span>${subtotal}</span>
          </p>
          <p style={{ display: "flex", justifyContent: "space-between" }}>
            <span>Shipping</span> <span>${shipping}</span>
          </p>
          <p style={{ display: "flex", justifyContent: "space-between", fontWeight: "bold" }}>
            <span>Total (Tax incl.)</span> <span>${total}</span>
          </p>
        </div>

        <button
          style={{
            marginTop: "20px",
            backgroundColor: "#44dfb0",
            color: "#fff",
            padding: "15px",
            width: "100%",
            border: "none",
            borderRadius: "10px",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          ${total} &nbsp;&nbsp; Checkout →
        </button>
      </div>
    </div>
  );
};

export default AddToCart;
