import React from 'react'
import Img1 from '/col1.png'
import Img2 from '/col2.png'
import Img3 from '/col3.png'

const collectionSection = () => {
  return (
    <>
        <div className="container py-5" id='gallery'>
            <h2 className="text-center " style={{fontWeight:'bolder'}}>Inspiration Collection</h2>
            <p className="text-center mb-4"> Lorem ipsum, dolor sit amet consectetur adipisicing </p>
            <div className="row " >
                <div className="col-md-3.5 col-lg-4 col-sm-12" style={{marginTop:'120px'}}>
                    <img src={Img1} className="img-fluid" alt="" width={420}/>
                </div>
                <div className="col-md-3.5 col-lg-4 col-sm-12" >
                    <img src={Img2} className="img-fluid" alt="" width={420} />
                </div>
                <div className="col-md-3.5 col-lg-4 col-sm-12"  style={{marginTop:'120px'}}>
                    <img src={Img3} className="img-fluid" alt="" width={420}/>
                </div>

            </div>
        </div>
    </>
  )
}

export default collectionSection