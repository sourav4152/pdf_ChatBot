import React from 'react'
import SplitText from "../../reactBits/HomeHeading"

const HeadingText = ({externalClass, headingText}) => {
  return (
    <SplitText
          text={headingText}
          className={externalClass}
          delay={100}
          duration={0.8}
          ease="power3.out"
          splitType="chars"
          from={{ opacity: 0, y: 40 }}
          to={{ opacity: 1, y: 0 }}
          threshold={0.1}
          rootMargin="-100px"
        />
  )
}

export default HeadingText