import React from 'react'

const FooterTitles = ({data="text", className=""}) => {
  return (
    <div className={`${className} footerTitles`}>{data}</div>
  )
}

export default FooterTitles