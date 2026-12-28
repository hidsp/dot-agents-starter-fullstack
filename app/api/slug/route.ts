import { makeSlug } from "../../../lib/slug";

export function GET(request: Request) {
	const result = makeSlug(new URL(request.url).searchParams.getAll("title"));
	return Response.json(result, {
		status: "slug" in result ? 200 : 400,
		headers: { "Cache-Control": "no-store" },
	});
}
