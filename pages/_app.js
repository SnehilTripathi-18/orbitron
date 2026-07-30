import "../styles/globals.css";
import { ChakraProvider } from "@chakra-ui/react";
import { extendTheme } from "@chakra-ui/react";
import Head from "next/head";
import "@fontsource/poppins";
import "@fontsource/montserrat";

const theme = extendTheme({
	fonts: {
		heading: `"Poppins", sans-serif;`,
		body: `"Poppins", sans-serif;`,
		secondary: `"Montserrat", sans-serif;`,
	},
	styles: {
		global: {
			body: {
				bg: "#161b22",
				color: "white",
			},
			a: {
				_hover: {
					textDecoration: "none",
				},
			},
			button: {
				height: "auto",
			},
		},
	},
});

function MyApp({ Component, pageProps }) {
	return (
		<>
			<Head>
				<title>Orbitron — Orbital Debris Tracker & Research</title>
				<meta
					name="description"
					content="Track satellites and debris, explore space sustainability data, and read the latest orbital debris news."
				/>
				<meta name="viewport" content="width=device-width, initial-scale=1" />
			</Head>
			<ChakraProvider theme={theme}>
				<Component {...pageProps} />
			</ChakraProvider>
		</>
	);
}

export default MyApp;
