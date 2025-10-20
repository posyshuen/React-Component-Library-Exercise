import React from "react"
import Tooltip from "../components/Tooltip"

export default function sectionTooltip() {
	return (
		<section>
			<h2>Tooltips</h2>
			<div className="tooltips-container">
				<Tooltip style="dark" tooltipText="Longer text to demonstrate width adjustment">
					Dark Tooltip
				</Tooltip>
				<Tooltip style="light" tooltipText="Short text">
					Light Tooltip
				</Tooltip>
			</div>
		</section>
	)
}
