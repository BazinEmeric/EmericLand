import React from "react";
import Modal from "./Modal";
import Register from "./Register";

const Connect = ({ SetpageModal }) => {
	return (
		<div className="containerModal">
			<div className="testModal" onClick={(e) => e.stopPropagation()}></div>
			<div className="modalContent" onClick={(e) => e.stopPropagation()}>
				<h2 className="titleconnect">Connexion</h2>
				<form>
					<p className="formstyletext">Idendifiant ou email</p>
					<input
						className="formstyleinput"
						type="email"
						name="email"
						id="email"
						placeholder="test@outlook.com"
					></input>
					<p className="formstyletext">Mot de passe</p>
					<input
						type="password"
						name="password"
						aria-hidden="true"
						className="formstyleinput"
					></input>
					<button type="submit" className="formstylebutton">
						se connecter
					</button>
				</form>
				<p className="formstyleregister">
					Première connexion? /{" "}
					<span
						className="register"
						onClick={() => {
							SetpageModal("register");
						}}
					>
						S'inscrire !
					</span>
				</p>
			</div>
		</div>
	);
};

export default Connect;
