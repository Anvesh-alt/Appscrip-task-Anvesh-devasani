import React from 'react'

const MobileTitles = ({data="text", className=""}) => {
  return (
    <div className={`${className} mobileTitle`}>{data}</div>
  )
}

export default MobileTitles
