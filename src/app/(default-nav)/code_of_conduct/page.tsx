"use client";

import { CodeOfConductContent } from "./CodeOfConductContent";
import { GenericPage } from "@/components/generic-page";

export default function CodeOfConductPage() {
  return (
    <GenericPage
      variant="thin"
      titleEle="Code of Conduct"
      subtitleEle="Expectations for keeping ByteFight safe, fair, and welcoming."
    >
      <CodeOfConductContent />
    </GenericPage>
  );
}
