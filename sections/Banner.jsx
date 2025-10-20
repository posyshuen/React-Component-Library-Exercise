import React from "react"
import Banner from "../components/Banner"

export default function sectionBanner() {
	return (
		<section>
			<h2>Banners</h2>
			<div className="banners-container">
				<Banner
					title="Update available"
					content="A new version of the application is available. Please update to the latest version for new features and improvements."
				/>
				<Banner title="Update available" />
				<Banner
					variant="success"
					title="Personal information saved"
					content="Thank you for updating your profile information."
				/>
				<Banner variant="success" title="Personal information saved" />
				<Banner
					variant="warning"
					title="Attention"
					content="The changes you made may not be saved if you leave this page."
				/>
				<Banner variant="warning" title="The changes you made may not be saved if you leave this page." />
				<Banner
					variant="error"
					title="Unable to save"
					content="Due to a server error, your changes could not be saved. Please try again later."
				/>
				<Banner variant="error" title="Unable to save" />
			</div>
		</section>
	)
}
