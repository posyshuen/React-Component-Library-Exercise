import React from "react"
import classnames from "classnames"

export default function Tooltip({children, tooltipText, style}) {
	let styleClass = style && `tooltip-${style}`

	return (
		<div className="tooltip">
			{children}
			<span className={classnames("tooltip-text", styleClass)}>{tooltipText}</span>
		</div>
	)
}
