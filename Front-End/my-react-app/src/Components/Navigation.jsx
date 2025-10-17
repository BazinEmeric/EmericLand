import React from "react";
import { NavLink } from "react-router-dom";
import Modal from "./Modal";

const Navigation = () => {
	return (
		<nav className="Navigation">
			<NavLink to="/" className={(nav) => (nav.isActive ? "nav-active" : "")}>
				<p className="linkclick">Acceuil</p>
			</NavLink>
			<NavLink
				to="/Connection"
				className={(nav) => (nav.isActive ? "nav-active" : "")}
			>
				<p className="linkclick">Se connecter</p>
			</NavLink>
			<NavLink
				to="/Jeton"
				className={(nav) => (nav.isActive ? "nav-active" : "")}
			>
				<p className="linkclick">Jeton</p>
			</NavLink>
			<NavLink
				to="/Apropos"
				className={(nav) => (nav.isActive ? "nav-active" : "")}
			>
				<p className="linkclick">A propos</p>
			</NavLink>
		</nav>
	);
};

export default Navigation;
