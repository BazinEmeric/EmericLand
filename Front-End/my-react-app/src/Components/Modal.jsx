import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { createPortal } from "react-dom";
import Connect from "./Connect";
import Register from "./Register";

const Modal = () => {
	const [ShowModal, SetShowModal] = useState(true);
	const [isOpen, setisopen] = useState(true);
	const [page, SetpageModal] = useState("connect");
	const pageModal =
		page === "connect" ? (
			<Connect SetpageModal={SetpageModal} />
		) : (
			<Register setisopen={setisopen} SetpageModal={SetpageModal} />
		);

	useEffect(() => {
		isOpen
			? () => {
					SetShowModal(true);
					setisopen(true);
			  }
			: () => {
					SetShowModal(false);
					setisopen(false);
			  };
	}, [isOpen]);

	if (isOpen) {
		return (
			<div>
				{ShowModal &&
					createPortal(
						<div
							className="modalOverlay"
							onClick={() => {
								SetShowModal(false);
								setisopen(false);
							}}
						>
							{pageModal}
						</div>,
						document.body
					)}
			</div>
		);
	} else {
		return <Navigate to="/" />;
	}
};

export default Modal;
