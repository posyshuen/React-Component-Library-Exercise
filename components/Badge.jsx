import React from "react"
import classnames from "classnames"

export default function Badge({children, color, variant}) {
	let variantClass = variant && `badge-${variant}`
	let styleClass = color && `badge-${color}`
	const allClasses = classnames(variantClass, styleClass, "badge")

	return <div className={allClasses}>{children}</div>
}
