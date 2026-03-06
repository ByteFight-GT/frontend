import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, ChevronRight, ExternalLink, Info, Terminal } from "lucide-react";

export default function CompeteResources() {
  // This points to public/game-docs/bf_2026/index.html
  const competition_code_name = "bf_2026";
  const docPath = `/game-docs/${competition_code_name}/index.html`;

  return (
    <div className="flex flex-col max-w-4xl px-8 mx-auto gap-10 py-12">
      
      {/* Breadcrumbs */}
      <div className="flex items-center text-sm text-muted-foreground gap-2">
        <span>Resources</span>
        <ChevronRight className="w-4 h-4" />
        <span className="text-foreground capitalize">
          {competition_code_name.replace(/_/g, ' ')}
        </span>
      </div>
    </div>
  );
}