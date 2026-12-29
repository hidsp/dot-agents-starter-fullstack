import { makeSlug } from "../lib/slug";

export default async function Page({
	searchParams,
}: {
	searchParams: Promise<{ title?: string | string[] }>;
}) {
	const { title = "A field guide to caf\u00e9s" } = await searchParams;
	const result = makeSlug(Array.isArray(title) ? title : [title]);
	return (
		<main>
			<header>
				<span>&#10035;</span> Slug Studio
			</header>
			<h1>From title to URL.</h1>
			<p>Make a lowercase, hyphenated path from a public title.</p>
			<form action="/" method="get">
				<label htmlFor="title">Page title</label>
				<div>
					<input
						id="title"
						name="title"
						required
						maxLength={120}
						defaultValue={Array.isArray(title) ? title[0] : title}
					/>
					<button type="submit">Generate &#8594;</button>
				</div>
			</form>
			<section>
				<small>PREVIEW</small>
				{"slug" in result ? (
					<>
						<output>/{result.slug}</output>
						<a href={`/api/slug?title=${encodeURIComponent(String(title))}`}>
							View API response &#8599;
						</a>
					</>
				) : (
					<p role="alert">{result.error}</p>
				)}
			</section>
		</main>
	);
}
