import { Toaster } from "@/components";
import { type LayoutProps } from "../layout";


export default async function MatchLayout(props: LayoutProps) {
  return (
    <>
      <main className="relative flex-1 flex items-center justify-center">
        {props.children}
      </main>

      <Toaster richColors />
    </>
  );
}
