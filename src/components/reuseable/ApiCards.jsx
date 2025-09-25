import React from 'react'
import { useState,useEffect } from 'react'
import { Link } from 'react-router'
import { addToCart } from './helper'

const ApiCards = () => {
  const [apiData, setapiData] = useState([])
  
useEffect(() => {
    fetch('https://dummyjson.com/products/category/furniture')
    .then((response) => response.json())
    .then((data) => {
      setapiData(data)
    })
    .catch((error) => {
      console.error('Error fetching data:', error)
    })  
}
, [])
  
 
  return (
    <>
      <div className='flex flex-row items-center justify-center'>
        

          <div className="container py-5" id="products">
        <h2 className="text-center" style={{ fontWeight: "bolder", marginBottom: '80px' }}>
          Our Products
        </h2>
        <div className="row g-4">
          {apiData.products && apiData.products.map((data) => (
            <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={data.id}>
              <div
                className="card border-0 shadow-sm position-relative"
                style={{ }}
                >
              <Link style={{textDecoration:'none'}} to={`/singleproduct/${data.id}`}>
                <div style={{ }}>
                  <img
                    src={data.thumbnail}
                    className="card-img-top"
                    alt={data.title}
                    style={{
                      height: "400px",
                      objectFit: "cover",
                    }}
                  />
                 
                </div>
                <div className="card-body">
                  <h5 className="card-title">{data.title}</h5>
                  <p className="card-text text-danger fw-bold">$ {data.price}</p>
                  <p className="card-text" style={{ fontSize: "14px" }}>
                    {"★".repeat(Math.min(5, Math.floor(data.rating)))}
                    {"☆".repeat(
                      5 - Math.min(5, Math.floor(data.rating))
                    )}
                    <span className="text-muted"> ({data.stock})</span>
                  </p>
                   <div onClick={()=>{addToCart(data)}}
                    style={{
                      
                      backgroundColor: "#000",
                      color: "#fff",
                      textAlign: "center",
                      padding: "10px",
                      fontWeight: "bold",
                      transition: "transform 0.3s",
                    }}
                    >
                    Add To Cart
                  </div>
                 
                </div>
                </Link>
              </div>

              <style>
                {`
                  .card:hover .add-to-cart {
                    transform: translateY(0%);
                    }
                `}
              </style>
            </div>
          ))}
          
        </div>
      </div>
      </div>

    
    </>
  )
}

export default ApiCards

