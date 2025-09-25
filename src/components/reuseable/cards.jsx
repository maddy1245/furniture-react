import React from "react";

const Cards = () => {
  const data = [
    {
      title: "Modern Grey Sofa",
      price: "Rs. 34,999",
      image:
        "https://img5.su-cdn.com/mall/file/2021/08/12/e1262e7d0fd94f1d8148fccd5717acbb.jpg",
      totalReviews: 120,
    },
    {
      title: "Luxury Velvet Armchair",
      price: "Rs. 22,500",
      image:
        "https://wallmantra.com/wp-content/uploads/doe-buck-lounge-chair-shell-motif-luxury-blue-velvet-lounge-chair-33469881122982.jpg",
      totalReviews: 78,
    },
    {
      title: "Wooden Coffee Table",
      price: "Rs. 11,999",
      image:
        "https://sweeek.twic.pics/products/295250/original/acct80kdpult-b573f823063692a907255229be338820.jpg?twic=v1/resize=1500/quality=70",
      totalReviews: 63,
    },
    {
      title: "Classic Brown Recliner",
      price: "Rs. 29,750",
      image:
        "https://m.media-amazon.com/images/I/71Ho3SBiVNL._AC_UF1000,1000_QL80_.jpg",
      totalReviews: 91,
    },
    {
      title: "Minimalist TV Console",
      price: "Rs. 14,500",
      image:
        "https://image.made-in-china.com/2f0j00mbJorZcdcsku/Modern-with-4-Drawers-Minimalist-Floating-TV-Stand-Walnut-Veneer-94-.webp",
      totalReviews: 35,
    },
    {
      title: "L-Shaped Sofa Set",
      price: "Rs. 59,999",
      image: "https://woodc.pk/wp-content/uploads/2023/06/zcvfg.jpg",
      totalReviews: 142,
    },
    {
      title: "Elegant Bedside Table",
      price: "Rs. 4,999",
      image:
        "https://m.media-amazon.com/images/I/61KQCXbcbGL._AC_UF894,1000_QL80_.jpg",
      totalReviews: 27,
    },
    {
      title: "Premium Study Desk",
      price: "Rs. 18,750",
      image: "https://m.media-amazon.com/images/I/81Wuout6cYL.jpg",
      totalReviews: 51,
    },
  ];

  return (
    <>
      <div className="container py-5" id="products">
        <h2 className="text-center" style={{ fontWeight: "bolder", marginBottom: '80px' }}>
          Our Products
        </h2>
        <div className="row g-4">
          {data.map((item, index) => (
            <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={index}>
              <div
                className="card border-0 shadow-sm position-relative"
                style={{ }}
              >
                <div style={{ }}>
                  <img
                    src={item.image}
                    className="card-img-top"
                    alt={item.title}
                    style={{
                      height: "400px",
                      objectFit: "cover",
                    }}
                  />
                 
                </div>
                <div className="card-body">
                  <h5 className="card-title">{item.title}</h5>
                  <p className="card-text text-danger fw-bold">{item.price}</p>
                  <p className="card-text" style={{ fontSize: "14px" }}>
                    {"★".repeat(Math.min(5, Math.floor(item.totalReviews / 30)))}
                    {"☆".repeat(
                      5 - Math.min(5, Math.floor(item.totalReviews / 30))
                    )}
                    <span className="text-muted"> ({item.totalReviews})</span>
                  </p>
                   <div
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
    </>
  );
};

export default Cards;
