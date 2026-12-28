import "./style.css";
export const metadata = {
	title: "Slug Studio",
	description: "Turn a title into a URL segment.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en">
			<body>{children}</body>
		</html>
	);
}
