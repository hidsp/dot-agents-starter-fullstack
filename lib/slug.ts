export type Result = { slug: string } | { error: string };

export function makeSlug(values: string[]): Result {
	const [title] = values;
	if (values.length !== 1 || !title?.trim() || title.length > 120) {
		return { error: "Enter one title of 1 to 120 characters." };
	}
	const slug = title
		.normalize("NFKD")
		.replace(/\p{M}/gu, "")
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-|-$/g, "");
	return slug ? { slug } : { error: "Include a Latin letter or digit." };
}
