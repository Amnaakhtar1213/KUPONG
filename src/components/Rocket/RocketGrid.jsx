import React from 'react'
import RocketDeliveryData from '../../Data/RocketData'
import RocketCard from './RocketCard'


const RocketGrid = ({setCart}) => {
  return (
    <div>
       <div className="grid grid-cols-1 md:grid-cols-4  lg:grid-cols-5 justify-items-center gap-4 mt-10">
        {
          RocketDeliveryData.map((product) => {
            return <RocketCard key={product.id} product={product}  setCart={setCart} />
          })
        }
         
        
      </div> 
    </div>
  )
}

export default RocketGrid
