import React from "react"
import ReactDOM from "react-dom/client"
import SectionBadges from "./sections/Badges"
import SectionButtons from "./sections/Buttons"
import SectionBanner from "./sections/Banner"
import SectionTooltip from "./sections/Tooltip"

function App() {
	return (
		<>
			<header>React Component Library Exercise</header>
			<main>
				<SectionBadges />
				<SectionButtons />
				<SectionBanner />
				<SectionTooltip />
			</main>
		</>
	)
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />)
