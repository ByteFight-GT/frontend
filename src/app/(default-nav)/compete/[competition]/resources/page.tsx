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

      {/* Header Section */}
      <div className="flex flex-col gap-4">
        <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl capitalize">
          {competition_code_name.replace(/_/g, ' ')} Resources
        </h1>
        <p className="leading-7 text-muted-foreground text-lg">
          Access the full technical specifications, API references, and competition rules below.
        </p>
      </div>

      {/* Main Documentation Link Card */}
      <Card className="bg-card border-2 border-border rounded-xl shadow-lg overflow-hidden transition-all hover:border-primary/50">
        <CardContent className="p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-primary/10">
                <BookOpen className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-foreground">
                  Game Documentation
                </h2>
                <p className="text-muted-foreground mt-1">
                  Read the complete guide for the current season, hosted as a static HTML resource.
                </p>
              </div>
            </div>

            <Button
              asChild
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-md"
            >
              <a 
                href={docPath} 
                target="_blank" 
                rel="noopener noreferrer"
              >
                Open Documentation
                <ExternalLink className="w-4 h-4 ml-2" />
              </a>
            </Button>
          </div>

          {/* Additional External Resources */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
            <Card className="bg-card border-border hover:border-primary/50 transition-all">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Terminal className="w-6 h-6 text-primary" />
                  <h3 className="text-xl font-bold">Dev Documentation</h3>
                </div>
                <p className="text-muted-foreground text-sm mb-4">
                  Access the developer-focused technical documentation and API specifications for the game engine.
                </p>
                <Button asChild variant="link" className="p-0 h-auto text-primary">
                  <a href="https://bytefight-dev.readthedocs.io/en/latest/" target="_blank" rel="noopener noreferrer">
                    View ReadTheDocs <ExternalLink className="w-3 h-3 ml-1" />
                  </a>
                </Button>
              </CardContent>
            </Card>

          </div>
        </CardContent>
      </Card>

      {/* Secondary Helper Text */}
      <p className="text-center text-sm text-muted-foreground italic">
        The documentation opens in a new tab to ensure your environment remains active.
      </p>
    </div>
  );
}