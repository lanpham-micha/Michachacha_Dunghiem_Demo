import React from 'react'

export function ImageWithFallback(props) {
  const { src, alt, style, className, ...rest } = props

  return (
    <div className="w-full h-full overflow-hidden bg-secondary flex items-center justify-center">
      <img 
        src={src} 
        alt={alt} 
        className={`${className ?? ''}`} 
        style={{ ...style }}
        loading="lazy"
        {...rest} 
      />
    </div>
  )
}