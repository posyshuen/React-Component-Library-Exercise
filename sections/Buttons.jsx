import React from "react"

import Button from "../components/Button"

export default function sectionButtons() {
	return (
		<section>
			<h2>Buttons</h2>
			<div className="buttons-container">
				<p>Small</p>
				<Button size="sm">Button</Button>
				<Button size="sm" disabled>
					Button
				</Button>
				<Button size="sm" variant="secondary">
					Button
				</Button>

				<Button size="sm" variant="secondary" disabled>
					Button
				</Button>
				<Button size="sm" variant="plain">
					Button
				</Button>

				<Button size="sm" variant="plain" disabled>
					Button
				</Button>
				<Button size="sm" variant="danger">
					Button
				</Button>

				<Button size="sm" variant="danger" disabled>
					Button
				</Button>

				<p>Medium (Default)</p>
				<Button>Button</Button>
				<Button disabled>Button</Button>
				<Button variant="secondary">Button</Button>

				<Button variant="secondary" disabled>
					Button
				</Button>
				<Button variant="plain">Button</Button>

				<Button variant="plain" disabled>
					Button
				</Button>
				<Button variant="danger">Button</Button>

				<Button variant="danger" disabled>
					Button
				</Button>
			</div>
		</section>
	)
}
