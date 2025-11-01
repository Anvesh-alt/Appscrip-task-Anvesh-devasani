import React from 'react'

const CardTitle = ({data="Name"}) => {
  return (
    <div className='titles truncate' title={data}>{data}</div>
  )
}

export default CardTitle