import React from 'react'

type buttonProp = {
  btnText : string,
  className?: string,
  style?: React.CSSProperties,
  onClick?: () => void,
  type?: "button" | "submit" | "reset"
}

export const Button: React.FC<buttonProp>= ({btnText, className, style, onClick, type = "button"}) => {
  return (
    <button type={type} className={className} style={style} onClick={onClick}>{btnText}</button>
  )
}

export default Button
