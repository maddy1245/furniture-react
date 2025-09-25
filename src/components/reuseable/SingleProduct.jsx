import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import { addToCart } from "./helper.js";

import Navbar from "./navbar";

const SingleProduct = () => {
  const params = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${params.id}`)
      .then((res) => res.json())
      .then((json) => setProduct(json));
  }, []);

  if (!product) return <div>Loading...</div>;

  return (
    <>
      {/* <Navbar /> */}
      <div style={{ padding: '60px 80px', fontFamily: 'sans-serif', background: '#fff',marginTop:'10%' }}>
        <div style={{ display: 'flex', gap: '60px' }}>
          {/* Left Images Section */}
          <div style={{ display: 'flex', gap: '20px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {product.images?.slice(0, 5).map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt=""
                  style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '8px',
                    objectFit: 'cover',
                    border: '1px solid #ddd',
                  }}
                />
              ))}
            </div>
            <div>
              <img
                src={product.thumbnail}
                alt={product.title}
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '12px',
                  objectFit: 'cover',
                }}
              />
            </div>
          </div>

          {/* Product Details */}
          <div style={{ flex: 1 }}>
            <h1 style={{ fontSize: '24px', fontWeight: 'bold' }}>{product.title}</h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: '10px 0' }}>
              <span style={{ fontSize: '18px', color: '#facc15' }}>★★★★☆</span>
              <span style={{ color: '#6b7280' }}>{product.rating} • {product.stock} in stock</span>
            </div>
            <p style={{ fontSize: '22px', color: '#9333ea', fontWeight: 'bold', margin: '20px 0 10px' }}>${product.price}</p>

            {/* Color options */}
            <p style={{ marginBottom: '8px', color: '#111827' }}>Colors</p>
            <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '6px', backgroundColor: '#cbd5d1' }}></div>
              <div style={{ width: '32px', height: '32px', borderRadius: '6px', backgroundColor: '#94a3b8' }}></div>
            </div>

            {/* Buttons */}
            <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
              <button onClick={()=>{addToCart(data)}} style={{
                flex: 1,
                padding: '12px',
                borderRadius: '8px',
                backgroundColor: '#f3e8ff',
                border: 'none',
                fontWeight: 'bold',
                cursor: 'pointer'
              }}>Add To Cart</button>
              <button style={{
                width: '48px',
                height: '48px',
                borderRadius: '8px',
                border: '1px solid #ddd',
                background: '#fff',
                fontSize: '20px',
                cursor: 'pointer'
              }}>♡</button>
            </div>

            <button style={{
              width: '100%',
              padding: '14px',
              backgroundColor: '#6b21a8',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontWeight: 'bold',
              fontSize: '16px',
              cursor: 'pointer'
            }}>Buy Now</button>

            {/* Description */}
            <div style={{ marginTop: '40px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 'bold' }}>Description</h3>
              <p style={{ color: '#4b5563', fontSize: '14px', marginTop: '8px', lineHeight: '1.6' }}>
                {product.description}
              </p>
            </div>

            {/* What's Included */}
            <div style={{ marginTop: '30px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: 'bold' }}>What's Included?</h3>
              <ul style={{ color: '#4b5563', fontSize: '14px', marginTop: '8px' }}>
                <li>Toss Pillow</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SingleProduct;
