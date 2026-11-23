import { InfoBlock } from "@/components";
import React from "react";

export const InfoBlockSection = () => {
  return (
    <section
      title="Information"
      className="w-full flex gap-12 max-w-[1248px] flex-wrap justify-center items-stretch"
    >
      <div
        data-aos="fade-right"
        data-aos-easing="ease-sine"
        data-aos-anchor-placement="center-bottom"
        data-aos-once="true"
        className="flex"
      >
        <InfoBlock
          title="What is ByteFight?"
          subheading="Basic Info"
          desc="ByteFight is a month-long coding competition where you will submit AI bots to play turn-based strategy games. We provide an engaging platform with a rating leaderboard, esports-style tournaments, cash prizes, and opportunities with corporate sponsors."
        />
      </div>

      <div
        data-aos="fade-up"
        data-aos-easing="ease-sine"
        data-aos-anchor-placement="center-bottom"
        data-aos-once="true"
        className="flex"
      >
        <InfoBlock
          title="Can I Play?"
          subheading="Getting Started"
          desc="ByteFight main competitions are open to everyone! All participants are eligible to win midseason/sprint prizes, and finals are open to undergraduate students only. Beginners are absolutely welcome too! We provide tutorials, sample bots, and a supportive community to help you get started. It's fun, trust"
        />
      </div>

      <div
        data-aos="fade-left"
        data-aos-easing="ease-sine"
        data-aos-anchor-placement="center-bottom"
        data-aos-once="true"
        className="flex"
      >
        <InfoBlock
          title="Want to Sponsor Us?"
          subheading="Corporate Partnerships"
          desc="Connect directly with top undergraduate computing talent. Sponsoring offers headline visibility, priority recruiting access, and the chance to support student-driven AI innovation."
          button={{
            label: "Contact Us",
            href: "mailto:sponsorship@bytefight.org",
          }}
        />
      </div>
    </section>
  );
};
