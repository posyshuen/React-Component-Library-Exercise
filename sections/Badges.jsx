import React from "react"
import Badge from "../components/Badge"

export default function sectionBadges() {
	return (
		<section>
			<h2>Badges</h2>
			<div className="badges-container">
				<p>Square</p>
				<Badge color="gray">Badge</Badge>
				<Badge color="red">Badge</Badge>
				<Badge color="yellow">Badge</Badge>
				<Badge color="green">Badge</Badge>
				<Badge color="blue">Badge</Badge>
				<Badge color="indigo">Badge</Badge>
				<Badge color="purple">Badge</Badge>
				<Badge color="pink">Badge</Badge>
				<p>Pill</p>
				<Badge color="gray" variant="pill">
					Badge
				</Badge>
				<Badge color="red" variant="pill">
					Badge
				</Badge>
				<Badge color="yellow" variant="pill">
					Badge
				</Badge>
				<Badge color="green" variant="pill">
					Badge
				</Badge>
				<Badge color="blue" variant="pill">
					Badge
				</Badge>
				<Badge color="indigo" variant="pill">
					Badge
				</Badge>
				<Badge color="purple" variant="pill">
					Badge
				</Badge>
				<Badge color="pink" variant="pill">
					Badge
				</Badge>
			</div>
		</section>
	)
}
