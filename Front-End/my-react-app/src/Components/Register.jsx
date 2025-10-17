import React, { useState } from "react";
import { Await } from "react-router-dom";
import Sendmailregister from "./Sendmailregister";

const Register = ({ setisopen, SetpageModal }) => {
	const [showError, setShowError] = useState(false);
	const [showError1, setShowError1] = useState(false);
	const [showError2, setShowError2] = useState(false);
	const [showError3, setShowError3] = useState(false);
	const [isCache, setIsCache] = useState(true);
	const [isCache1, setIsCache1] = useState(true);
	const [messageErrorUsername, setMessageErrorUsername] = useState("");
	const [messageErrorEmail, setMessageErrorEmail] = useState("");
	const [messageError, setMessageError] = useState(
		<p className="messagedefault">
			Au moins 8 Caractères, un Chiffre, une Majuscule <br />
			et un Caractère spécial.
		</p>
	);

	function validateUsername(username) {
		if (username.length < 3) {
			setMessageErrorUsername(
				<p className="messagedefault errorMessageEmailUsername">
					Le nom d'utilisateur doit contenir au moins 3 caractères
				</p>
			);
			setShowError3(true);
		} else {
			setShowError3(false);
			setMessageErrorUsername("");
		}
	}
	function validateEmail(email) {
		const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
		if (!email.match(emailRegex)) {
			setMessageErrorEmail(
				<p className="messagedefault errorMessageEmailUsername">
					Email incorrect - exemple : monadresse@email.com
				</p>
			);
			setShowError2(true);
		} else {
			setShowError2(false);
			setMessageErrorEmail("");
		}
	}

	function validatePasswordover(message) {
		const passconfirm = document.getElementById("passwordconfirm");
		const password = document.getElementById("password");
		if (message !== "valid") {
			setShowError(true);
			passconfirm.placeholder = "Mot de passe incorrect";
			passconfirm.value = "";
			setShowError1(true);
			password.placeholder = "Mot de passe incorrect";
			password.value = "";
			password.focus();
			setMessageError(message);
		} else {
			setMessageError("Mot de passes corrects et validés !");
		}
	}

	function validatePassword(password) {
		const hasMinLength = password.length >= 8;
		const hasUppercase = /[A-Z]/.test(password);
		const hasNumber = /\d/.test(password);
		const hasSpecialChar = /[!@#$%^&*()_+[\]{};:'",.<>?/\\|`~\-_=]/.test(
			password
		);
		return {
			isValid: hasMinLength && hasUppercase && hasNumber && hasSpecialChar,
			errors: {
				minLength: hasMinLength,
				uppercase: hasUppercase,
				number: hasNumber,
				specialChar: hasSpecialChar,
			},
		};
	}

	function handleSubmit(event) {
		event.preventDefault();
		if (
			event.target.form[2].value === event.target.form[3].value &&
			event.target.form[2].value !== ""
		) {
			let result = validatePassword(event.target.form[2].value);
			if (!result.isValid) {
				const messages = (
					<ul>
						<h3 className="titleMessageErrorModal">
							Le mot de passe est incorrect, il doit contenir :
						</h3>
						{!result.errors.minLength ? <li>au moins 8 caractères</li> : null}
						{!result.errors.uppercase ? <li>au moins une majuscule</li> : null}
						{!result.errors.number ? <li>au moins un chiffre</li> : null}
						{!result.errors.specialChar ? (
							<li>au moins un caractère spécial</li>
						) : null}
					</ul>
				);
				validatePasswordover(messages);
			} else {
				validatePasswordover("valid");
			}
		} else {
			validatePasswordover("Les mots de passe ne correspondent pas");
		}
		validateUsername(event.target.form[0].value);
		validateEmail(event.target.form[1].value);
		if (!showError && !showError1 && !showError2 && !showError3) {
			const data = {
				username: event.target.form[0].value,
				email: event.target.form[1].value,
				password: event.target.form[2].value,
			};
			<Sendmailregister data={data} />;
		}
	}

	return (
		<div className="containerModal containerregisterModal">
			<div
				className="testModal registerModal"
				onClick={(e) => e.stopPropagation()}
			></div>
			<div
				className="modalContent modalregisterContent"
				onClick={(e) => e.stopPropagation()}
			>
				<div className="modalregisterheader">
					<img
						src="ARROW-LEFT.png"
						className="arrow-left-modal"
						alt="fleche retour en arriere"
						onClick={() => {
							SetpageModal("connect");
						}}
					/>
					<h2 className="titleregister">Inscription</h2>
					<img
						src="CROSS.png"
						className="cross-modal"
						alt="croix pour fermer"
						onClick={() => {
							setisopen(false);
						}}
					/>
				</div>
				<form>
					<p className="formstyletext">Nom d'utilisateur</p>
					<input
						className={
							showError3 ? "formstyleinput inputError" : "formstyleinput"
						}
						onChange={(value) => validateUsername(value.target.value)}
						type="text"
						name="username"
						id="username"
						placeholder="Votre nom d'utilisateur"
					></input>
					{messageErrorUsername}
					<p className="formstyletext">Email</p>
					<input
						className={
							showError2 ? "formstyleinput inputError" : "formstyleinput"
						}
						onChange={(value) => validateEmail(value.target.value)}
						type="email"
						name="email"
						id="email"
						placeholder="mon-adresse@mon-email.mail"
					></input>
					{messageErrorEmail}
					<p className="formstyletext">Mot de passe</p>
					<div className="containerInput">
						<img
							src="EYE.png"
							alt="icone oeil"
							className={isCache ? "eyeicon cache" : "eyeicon"}
							onClick={() => {
								setIsCache(true);
							}}
						/>
						<img
							src="EYE-CLOSE.png"
							alt="icone oeil barré"
							className={!isCache ? "eyeicon cache" : "eyeicon"}
							onClick={() => {
								setIsCache(false);
							}}
						/>
						<input
							type={isCache ? "password" : "text"}
							name="password"
							id="password"
							aria-hidden="true"
							className={
								showError ? "formstyleinput inputError" : "formstyleinput"
							}
							onClick={() => setShowError(false)}
							onChange={() => setShowError(false)}
							placeholder="Votre mot de passe"
						></input>
					</div>
					<p className="formstyletext">Confirmer le Mot de passe</p>
					<div className="containerInput">
						<img
							src="EYE.png"
							alt="icone oeil"
							className={isCache1 ? "eyeicon cache" : "eyeicon"}
							onClick={() => {
								setIsCache1(true);
							}}
						/>
						<img
							src="EYE-CLOSE.png"
							alt="icone oeil barré"
							className={!isCache1 ? "eyeicon cache" : "eyeicon"}
							onClick={() => {
								setIsCache1(false);
							}}
						/>
						<input
							type={isCache1 ? "password" : "text"}
							name="passwordconfirm"
							id="passwordconfirm"
							aria-hidden="true"
							className={
								showError1 ? "formstyleinput inputError" : "formstyleinput"
							}
							onClick={() => setShowError1(false)}
							onChange={() => setShowError1(false)}
							placeholder="Votre mot de passe"
						></input>
					</div>
					<div className="errorMessage">{messageError}</div>
					<button
						type="submit"
						onClick={(event) => {
							handleSubmit(event);
						}}
						className="formstylebutton"
					>
						Suivant
					</button>
				</form>
				<div className="modalregisterfooter">
					<p className="modalStep">Étape 1/3</p>
				</div>
			</div>
		</div>
	);
};

export default Register;
