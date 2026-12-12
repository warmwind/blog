import { getCollection } from "astro:content";
import getSortedPosts from "./getSortedPosts";

const getDefaultPosts = async () =>
  getSortedPosts(
    await getCollection("blog", ({ data }) => data.postType === "default")
  );

export default getDefaultPosts;
