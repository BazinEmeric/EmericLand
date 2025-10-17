import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../Pages/Home";
import Connection from "../Pages/Connection";

const RouterCompo = () => {
	/*<Route path="/Apropos" element={<Apropos />} />
				<Route path="*" element={<Page404 />} />
				<Route
					path="/Fiche_logement/:selectedId"
					element={<Fiche_logement />}
				/>*/

	return (
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/Connection" element={<Connection />} />
			</Routes>
		</BrowserRouter>
	);
};

export default RouterCompo;
