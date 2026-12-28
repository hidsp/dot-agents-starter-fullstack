import { expect, it } from "vitest";
import { GET } from "../app/api/slug/route";
import { makeSlug } from "../lib/slug";

it("normalizes accents and punctuation", async () => {
	const response = GET(
		new Request("https://example.test/api/slug?title=Caf%C3%A9+%26+Tea!"),
	);
	expect(response.status).toBe(200);
	expect(response.headers.get("cache-control")).toBe("no-store");
	expect(await response.json()).toEqual({ slug: "cafe-tea" });
});
it.each([
	"",
	"title=+++",
	"title=---",
	"title=a&title=b",
	`title=${"x".repeat(121)}`,
])("rejects invalid query %s", async (query) => {
	const response = GET(new Request(`https://example.test/api/slug?${query}`));
	expect(response.status).toBe(400);
	expect(await response.json()).toHaveProperty("error");
});
it("accepts exactly 120 characters", () => {
	const title = "x".repeat(120);
	expect(makeSlug([title])).toEqual({ slug: title });
});
