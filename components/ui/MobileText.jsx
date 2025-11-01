import React from 'react'

const MobileText = ({data="text", className=""}) => {
  return (
    <div className={`${className} mobileText`}>{data}</div>
  )
}

export default MobileText