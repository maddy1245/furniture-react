import React from 'react'
import Img1 from '/slider-1.jpg'
import Img2 from '/slider-2.jpg'
import Img3 from '/slider-3.jpg'

const Slider = () => {
  return (
    <>
      <div id="carouselExampleCaptions" className="carousel slide carousel-fade" data-bs-ride="carousel">
        <div className="carousel-indicators">
          <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
          <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="1" aria-label="Slide 2"></button>
          <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="2" aria-label="Slide 3"></button>
        </div>

        <div className="carousel-inner" id='home'>
          <div className="carousel-item active">
            <img src={Img1} className="d-block w-100" alt="..." height={900} />
            <div className="carousel-caption d-none d-md-block text-start" style={{
              right: '15%',
              left: 'auto',
              top: '25%',
              bottom: 'auto',
              backgroundColor: '#e9f6fb',
              color: '#054c73',
              padding: '40px',
              borderRadius: '15px',
              maxWidth: '500px'
            }}>
              <p style={{ letterSpacing: '2px', fontSize: '14px', color: '#333' }}>New Arrival</p>
              <h2 style={{ fontWeight: 'bold', fontSize: '40px', lineHeight: '1.2' }}>
                Discover Our <br /> New Collection
              </h2>
              <p style={{ margin: '15px 0', color: '#333' }}>
              Ea odio fugiat magnam corporis alias, laborum voluptas facere. Porro, dignissimos labore sed sequi dolorum similique.
              </p>
              <button className='btn' style={{
                backgroundColor: '#054c73',
                color: '#fff',
                padding: '10px 25px',
                borderRadius: '25px',
                fontWeight: 'bold'
              }}>
                BUY NOW
              </button>
            </div>
          </div>
          <div className="carousel-item active">
            <img src={Img2} className="d-block w-100" alt="..." height={900} />
            <div className="carousel-caption d-none d-md-block text-start" style={{
              right: '15%',
              left: 'auto',
              top: '25%',
              bottom: 'auto',
              backgroundColor: '#e9f6fb',
              color: '#054c73',
              padding: '40px',
              borderRadius: '15px',
              maxWidth: '500px'
            }}>
              <p style={{ letterSpacing: '2px', fontSize: '14px', color: '#333' }}>Limited Time Offer</p>
              <h2 style={{ fontWeight: 'bold', fontSize: '40px', lineHeight: '1.2' }}>
                Bring Comfort  <br /> to Your Home
              </h2>
              <p style={{ margin: '15px 0', color: '#333' }}>
                Lorem ipsum dolor, sit amet consectetur elit. Quod nobis expedita ut officiis?nemo sequi maxime earum quaerat?
              </p>
              <button className='btn' style={{
                backgroundColor: '#054c73',
                color: '#fff',
                padding: '10px 25px',
                borderRadius: '25px',
                fontWeight: 'bold'
              }}>
                BUY NOW
              </button>
            </div>
          </div>
          <div className="carousel-item active">
            <img src={Img3} className="d-block w-100" alt="..." height={900} />
            <div className="carousel-caption d-none d-md-block text-start" style={{
              right: '15%',
              left: 'auto',
              top: '25%',
              bottom: 'auto',
              backgroundColor: '#e9f6fb',
              color: '#054c73',
              padding: '40px',
              borderRadius: '15px',
              maxWidth: '500px'
            }}>
              <p style={{ letterSpacing: '2px', fontSize: '14px', color: '#333' }}>Trending Now</p>
              <h2 style={{ fontWeight: 'bold', fontSize: '40px', lineHeight: '1.2' }}>
                Make Your <br /> Interior Modern
              </h2>
              <p style={{ margin: '15px 0', color: '#333' }}>
                Non voluptas est sunt cupiditate iure repellendus molestias sint numquam! iste ratione voluptas optio nihil error eius ut hic?
              </p>
              <button className='btn' style={{
                backgroundColor: '#054c73',
                color: '#fff',
                padding: '10px 25px',
                borderRadius: '25px',
                fontWeight: 'bold'
              }}>
                BUY NOW
              </button>
            </div>
          </div>

        </div>

        {/* Controls */}
        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </>
  )
}

export default Slider
