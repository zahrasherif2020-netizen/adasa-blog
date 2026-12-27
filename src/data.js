import raw from "./posts.json";

export const { posts, siteInfo } = raw;
export const categories = raw.categories.map((c) => c.name);
