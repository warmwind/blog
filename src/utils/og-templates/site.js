import { SITE } from "@/config";
import frame from "./frame";

export default () =>
  frame({
    title: SITE.headline,
    subtitle: SITE.desc,
    footer: new URL(SITE.website).hostname,
  });
