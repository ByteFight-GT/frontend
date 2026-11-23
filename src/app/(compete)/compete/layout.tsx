"use server";

import { Toaster } from "@/components";

// very simple toplevel wrapper for the compete pages
// the REAL stuff is in the /compete/[competition]/layout.tsx
// since that one can access url params (navbar/sidebar need that)
export default async function CompeteLayout(props: {children: React.ReactNode}) {
  return (
    <>
      {props.children}
      <Toaster richColors />
    </>
  );
}
