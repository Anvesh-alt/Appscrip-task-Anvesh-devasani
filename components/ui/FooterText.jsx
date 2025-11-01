import React from 'react'

const FooterText = ({data="text" , className=""}) => {
  return (
    <div className={`${className} footerTextPrimary`}>{data}</div>
  )
}

export default FooterText