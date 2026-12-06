import React from "react";
import GridLineGame from "../GridLineGame";
import styles from "./GridLineGamePage.module.css";

// The game fills the viewport below the navbar; the site footer follows in normal flow, below the fold.
const GridLineGamePage = () => (
	<main className={styles.page}>
		<GridLineGame />
	</main>
);

export default GridLineGamePage;
