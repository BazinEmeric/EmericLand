import React from "react";

const Sendmailregister = ({ data }) => {
	async function postSubmit(data) {
		await fetch("http://localhost:5000/api/auth/register", {
			method: "POST",
			headers: { "content-type": "application/json" },
			body: JSON.stringify(data),
		});
	}
	postSubmit(data);
	return <div></div>;
};

export default Sendmailregister;
