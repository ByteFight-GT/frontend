"use client";

import Image from "next/image";
import React from "react";

export const MillenniumInfoSection = () => {
  return (
    <section
      title="Millennium Info Session"
      className="w-full flex max-w-[1248px] flex-wrap items-center justify-center gap-8"
    >
      <div className="text-center xl:text-left max-w-2xl">
        <div className="flex flex-col items-center xl:items-start gap-3 mb-4 ">
          <Image
            src="/misc/Millennium_Management_logo_m.png"
            alt="Millennium logo"
            width={384} // these dont do anything but are still reqd?? wtf nextjs
            height={192}
            className="h-20 w-auto"
          />
          <h2 className="text-3xl sm:text-4xl md:text-5xl text-foreground font-semibold">
            Millennium Info Session
          </h2>
        </div>
        <p className="mt-4 text-lg sm:text-xl text-secondary-foreground">
          Meet Millennium professionals, learn about internships, and hear how
          to stand out. Quick intro plus time to ask questions. <br />
          <span className="font-semibold text-primary">
            📅 March 5 · 4:30-5:30 PM
          </span>
        </p>
        {/* Open in new tab */}
        <a
          href="https://docs.google.com/forms/d/e/1FAIpQLSfWi_8BglCroqSurd4rULavSsa3J9-v47BW04ehXgLqr9qc8Q/viewform?usp=send_form"
          className="inline-block mt-6 text-primary underline underline-offset-4"
          target="_blank"
          rel="noopener noreferrer"
        >
          Sign up here!
        </a>
      </div>

      <div className="flex flex-col items-center gap-3">
        <div className="w-40 h-40 sm:w-48 sm:h-48 border border-border rounded-xl bg-background flex items-center justify-center p-2">
          <Image
            src="/misc/Millennium_infosession_qrcode.png"
            alt="Millennium info session QR code"
            width={176}
            height={176}
            className="h-full w-full object-contain"
          />
        </div>
        <span className="text-sm text-muted-foreground">Scan to sign up</span>
      </div>
    </section>
  );
};
