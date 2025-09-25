import React from 'react'
import Img1 from '/cat1.png'
import Img2 from '/cat2.png'
import Img3 from '/cat3.png'

const categorySection = () => {
  return (
    <>
     <div className="container py-5" id='category'>
                <h2 className="text-center " style={{fontWeight:'bolder'}}>Browse The Range</h2>
                <p className="text-center mb-4"> Lorem ipsum dolor sit amet, consectetur adipiscing elit. </p>
                <div className="col d-flex justify-content-center flex-direction-row align-items-center gap-4" >
                    <div className="col-md-3.5 mt-4" >
                        <img src={Img1} className="img-fluid" alt="" width={420}/>
                        <p style={{textAlign:'center', marginTop:'20px' ,fontSize:'28px', fontWeight :'bold'}}>Dining</p>
                    </div>
                    <div className="col-md-3.5 mt-4" >
                        <img src={Img2} className="img-fluid" alt="" width={420} />
                        <p style={{textAlign:'center', marginTop:'20px' ,fontSize:'28px', fontWeight :'bold'}}>Living</p>
                    </div>
                    <div className="col-md-3.5 mt-4" >
                        <img src={Img3} className="img-fluid" alt="" width={420}/>
                        <p style={{textAlign:'center', marginTop:'20px' ,fontSize:'28px', fontWeight :'bold'}}>Bedroom</p>
                    </div>
    
                </div>
            </div>
    </>
  )
}

export default categorySection