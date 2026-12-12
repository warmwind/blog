import { SITE } from "@/config";
import frame from "./frame";

export default (post) =>
  frame({
    title: post.data.title,
    footer: `${post.data.author} · ${new URL(SITE.website).hostname}`,
  });
