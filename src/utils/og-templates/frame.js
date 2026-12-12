import satori from "satori";
import { SITE } from "@/config";
import loadOgFonts from "../loadOgFonts";

const COLORS = {
  background: "#faf9f6",
  foreground: "#292c28",
  muted: "#6b6e68",
  accent: "#65734b",
  border: "#e5e4dc",
};

const text = (children, style) => ({ type: "div", props: { style, children } });

const TITLE_SIZES = [
  { maxLength: 24, fontSize: 64 },
  { maxLength: 48, fontSize: 52 },
  { maxLength: Infinity, fontSize: 42 },
];

const titleSizeFor = (title) =>
  TITLE_SIZES.find(({ maxLength }) => title.length <= maxLength).fontSize;

export default ({ title, subtitle, footer }) =>
  satori(
    {
      type: "div",
      props: {
        style: {
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 88px",
          background: COLORS.background,
          color: COLORS.foreground,
          fontFamily: "IBM Plex Sans SC",
        },
        children: [
          {
            type: "div",
            props: {
              style: { display: "flex", fontSize: 30, fontWeight: 700 },
              children: [SITE.title, text(".", { color: COLORS.accent })],
            },
          },
          {
            type: "div",
            props: {
              style: { display: "flex", flexDirection: "column", gap: 24 },
              children: [
                text(title, {
                  fontSize: titleSizeFor(title),
                  fontWeight: 700,
                  lineHeight: 1.3,
                  display: "block",
                  lineClamp: 3,
                }),
                subtitle && text(subtitle, { fontSize: 30, color: COLORS.muted }),
              ].filter(Boolean),
            },
          },
          text(footer, {
            display: "flex",
            paddingTop: 28,
            borderTop: `2px solid ${COLORS.border}`,
            fontSize: 26,
            color: COLORS.muted,
          }),
        ],
      },
    },
    { width: 1200, height: 630, embedFont: true, fonts: loadOgFonts() },
  );
