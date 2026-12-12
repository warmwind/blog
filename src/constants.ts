import type { Props } from "astro";
import IconMail from "@/assets/icons/IconMail.svg";
import IconGitHub from "@/assets/icons/IconGitHub.svg";
import IconBrandX from "@/assets/icons/IconBrandX.svg";
import IconXiaohongshu from "@/assets/icons/IconXiaohongshu.svg";
import IconBilibili from "@/assets/icons/IconBilibili.svg";
import { SITE } from "@/config";

interface Social {
  name: string;
  href: string;
  linkTitle: string;
  icon: (_props: Props) => Element;
}

export const SOCIALS: Social[] = [
  {
    name: "GitHub",
    href: "https://github.com/warmwind",
    linkTitle: `${SITE.author} on GitHub`,
    icon: IconGitHub,
  },
  {
    name: "X",
    href: "https://x.com/peng_jiang",
    linkTitle: `${SITE.author} on X`,
    icon: IconBrandX,
  },
  {
    name: "小红书",
    href: "https://www.xiaohongshu.com/user/profile/54ea86b1a46e9618e67688c0",
    linkTitle: `${SITE.author} 的小红书`,
    icon: IconXiaohongshu,
  },
  {
    name: "B站",
    href: "https://space.bilibili.com/701372117",
    linkTitle: `${SITE.author} 的 B站`,
    icon: IconBilibili,
  },
] as const;

export const SHARE_LINKS: Social[] = [
  {
    name: "X",
    href: "https://x.com/intent/post?url=",
    linkTitle: `分享到 X`,
    icon: IconBrandX,
  },
  {
    name: "Mail",
    href: "mailto:?subject=See%20this%20post&body=",
    linkTitle: `通过邮件分享`,
    icon: IconMail,
  },
] as const;

const UTM = "utm_source=oscar&utm_medium=blog";

export const MOVIE_WIKIA_URL = `https://moviewikia.com?${UTM}`;

export interface Game {
  name: string;
  genre: string;
  description: string;
  basedOn?: string;
  href: string;
}

export const GAMES: Game[] = [
  {
    name: "爆发夜 · 最后一单",
    genre: "第一人称 · 射击",
    description: "雪夜里还有一份急件要送进医院。开车、射击，按关卡计时冲榜。",
    basedOn: "生化危机：爆发夜",
    href: `https://outbreak.moviewikia.com/?${UTM}`,
  },
  {
    name: "筑梦师：折叠之城",
    genre: "第一人称 · 射击",
    description: "走进一座空无一人的梦境城市，把街区折成墙，重力随之换向。",
    basedOn: "盗梦空间",
    href: `https://fold.moviewikia.com/?lang=zh&${UTM}`,
  },
  {
    name: "看图猜影",
    genre: "问答 · 排行榜",
    description: "看一帧画面，四选一猜片名，冲全球排行榜。",
    href: `https://play.moviewikia.com/?lang=zh&${UTM}`,
  },
  {
    name: "片场侦探",
    genre: "3D · 猜电影",
    description: "在夜晚的片场里找胶片罐，认出剧照，收集电影票根。",
    href: `https://go.moviewikia.com/?${UTM}`,
  },
];
