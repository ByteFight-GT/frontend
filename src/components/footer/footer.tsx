import Image from "next/image";
import Link from "next/link";
import {
  IconBrandDiscordFilled,
  IconBrandInstagram,
} from "@tabler/icons-react";
import { DEFAULT_COMPETE_PATH } from "@/utils/competition";
import styles from "./footer.module.css";

const FOOTER_LINKS = [
  { label: "Home", href: "/home" },
  { label: "Compete", href: DEFAULT_COMPETE_PATH },
  // { label: "Leaderboard", href: "/leaderboard" },
  // { label: "Schedule", href: "/schedule" },
  { label: "Devs", href: "/devs" },
  { label: "Past Years", href: "/past_years" },
  { label: "Feature Request", href: "https://discord.gg/QCndpT7tjv" },
  { label: "Privacy", href: "/privacy" },
  { label: "Sign Up", href: "/signup" },
  // { label: "Sponsor", href: "mailto:" + email },
];

const FOOTER_SOCIALS = [
  {
    type: "instagram",
    href: "https://www.instagram.com/bytefightgt?igsh=aDJiYnl2YWU1YTU1&utm_source=qr",
    icon: <IconBrandInstagram className={styles["footer-social-icon"]} />,
  },
  {
    type: "discord",
    href: "https://discord.gg/uakrHEcAaN",
    icon: <IconBrandDiscordFilled className={styles["footer-social-icon"]} />,
  }
]

export default function Footer() {
  return (
    <footer className={styles.footer}
    data-aos="fade-up"
    data-aos-easing="ease-sine"
    data-aos-anchor-placement="center-bottom"
    data-aos-once="true">
      <Image
        src="/footer_logo.svg"
        alt=""
        width={600}
        height={600}
        className={styles["footer-logo"]}
        aria-hidden="true"
        priority
      />

      <Link className={styles["footer-mainlink"]} href="/">ByteFight</Link>
      
      <ul className={styles["footer-links"]}>
        {FOOTER_LINKS.map(item => (
          <li key={item.href}>
            <Link href={item.href} className={styles["footer-link"]}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>

      <ul className={styles["footer-socials"]}>
        {FOOTER_SOCIALS.map(item => (
          <li key={item.href} aria-label={item.type}>
            <Link href={item.href} target="_blank" rel="noopener noreferrer">
              {item.icon}
            </Link>
          </li>
        ))}
      </ul>
    </footer>
  );
}
