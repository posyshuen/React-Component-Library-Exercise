import React from "react"
import classnames from "classnames"

export default function Button({children, size, variant}) {
	let sizeClass = size && `button-${size}`
	let variantClass = variant && `button-${variant}`
	const allClasses = classnames(sizeClass, variantClass)

	return <button className={allClasses}>{children}</button>
}
