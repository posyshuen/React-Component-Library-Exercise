import React from "react"
import classnames from "classnames"

const VARIANT_CONFIG = {
	warning: {icon: "emergency_home"},
	error: {icon: "warning"},
	success: {icon: "check_circle"},
	info: {icon: "info"},
}

export default function Banner({title, content, variant = "info"}) {
	const config = VARIANT_CONFIG[variant] || VARIANT_CONFIG.info
	const allClasses = classnames(`banner-${variant}`, "banner")

	return (
		<div className={allClasses}>
			<span className="material-symbols-rounded">{config.icon}</span>

			<div className="banner-text">
				<h4>{title}</h4>
				{content && <p>{content}</p>}
			</div>
		</div>
	)
}
