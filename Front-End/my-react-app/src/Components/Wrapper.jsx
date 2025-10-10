import React from "react";

const Wrapper = ({ width }) => {
	const listhexagon = [];
	for (let i = 0; i < width / 50 + 1; i++) {
		listhexagon.push(
			<div className="hexagon" key={"keylisthexH" + i} width={width}></div>
		);
	}
	//console.log("nombre horizontal = " + width / 55 + 1);
	return <div className="hex">{listhexagon}</div>;
};

export default Wrapper;
