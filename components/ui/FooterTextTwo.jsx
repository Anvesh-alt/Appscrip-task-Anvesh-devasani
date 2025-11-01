import React from 'react'

const FooterTextTwo = ({data="text", className=""}) => {
  return (
    <div className={`${className} footerTextSecondary`}>{data}</div>
  )
}

export default FooterTextTwo