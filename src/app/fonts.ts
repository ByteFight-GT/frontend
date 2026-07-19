import { Plus_Jakarta_Sans, Sometype_Mono } from "next/font/google";

export const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-normal",
});

export const sometypeMono = Sometype_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const fontVariables = `${plusJakartaSans.variable} ${sometypeMono.variable}`;