import React from "react";
import Head from "@docusaurus/Head";
import Layout from "@theme/Layout";
import useBaseUrl from "@docusaurus/useBaseUrl";
import GridLineGamePage from "@site/src/components/GridLineGamePage";

export default function GridLines()
{
	const image = useBaseUrl(
		"/img/grid-lines-og.jpg",
		{
			absolute: true,
		},
	);
	return (
		<Layout
			title="Grid Line Game"
			description="A puzzle game where you draw lines through all connections on a grid"
		>
			<Head>
				<meta property="og:image" content={image} />
				<meta name="twitter:image" content={image} />
			</Head>
			<GridLineGamePage />
		</Layout>
	);
}
