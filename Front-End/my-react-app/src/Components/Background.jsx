import React, { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import Wrapper from "./Wrapper";
import Footer from "./Footer";

function Usewiewport() {
	const [size, setSize] = useState({
		width: window.innerWidth,
		height: window.innerHeight,
	});

	useEffect(() => {
		const handleResize = () => {
			setSize({
				width: window.innerWidth,
				height: window.innerHeight,
			});
		};
		window.addEventListener("resize", handleResize);
		return () => {
			window.removeEventListener("resize", handleResize);
		};
	}, []);

	return size;
}

const Background = () => {
	const { width, height } = Usewiewport();
	const listhex = [];
	for (let i = 0; i - 1 < height / 34; i++) {
		listhex.push(<Wrapper key={"keylisthexV" + i} width={width} />);
	}
	return (
		<div className="ImgBG">
			<img src="background2.jpg" alt="image de fond forme géométrique" />
			<Footer />
			<div className="wrapper">{listhex}</div>
		</div>
	);
};

export default Background;
