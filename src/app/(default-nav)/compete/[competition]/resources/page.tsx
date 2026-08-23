import React from "react";
import { Button, Card, CardContent } from "@/components";
import { 
  BookOpen, 
  ExternalLink, 
  FolderDown, 
  Youtube 
} from "lucide-react";

// Sub-component for the smaller resource cards to keep the main code clean
const ResourceCard = ({ icon: Icon, title, description, linkText, href, iconColor = "text-primary" }) => (
  <Card className="bg-card border-border hover:border-primary/50 transition-all flex flex-col">
    <CardContent className="p-6 flex flex-col h-full">
      <div className="flex items-center gap-3 mb-4">
        <Icon className={`w-6 h-6 ${iconColor}`} />
        <h3 className="text-lg font-bold">{title}</h3>
      </div>
      <p className="text-muted-foreground text-sm mb-6 flex-grow">
        {description}
      </p>
      <Button asChild variant="link" className="p-0 h-auto text-primary justify-start hover:no-underline group">
        <a href={href} target="_blank" rel="noopener noreferrer" className="flex items-center">
          {linkText} 
          <ExternalLink className="w-3 h-3 ml-1 opacity-70 group-hover:translate-x-0.5 transition-transform" />
        </a>
      </Button>
    </CardContent>
  </Card>
);


type CompeteResourcesProps = {
  params: Promise<{ competition: string }>;
};
export default async function CompeteResources(props: CompeteResourcesProps) {

  const { competition } = await props.params;

  const docPath = `/comps/${competition}/docs/resources/index.html`;

  return (
    <div className="flex flex-col max-w-4xl px-8 mx-auto gap-10 py-12">
      
      {/* 
      // TODO: add back when we have a global competitions context
      // otherwise we have to pull the name every time
      <nav className="flex items-center text-sm text-muted-foreground gap-2">
        <span className="hover:text-foreground cursor-default transition-colors">Resources</span>
        <ChevronRight className="w-4 h-4" />
        <span className="text-foreground capitalize font-medium">
          {displayName}
        </span>
      </nav> */}

      {/* Header Section */}
      <header className="flex flex-col gap-4">
        <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl capitalize">
          Resources
        </h1>
        <p className="leading-7 text-muted-foreground text-lg max-w-2xl">
          Access the full technical specifications, API references, and competition rules below.
        </p>
      </header>

      {/* Additional External Resources */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ResourceCard 
          icon={FolderDown}
          title="Client Downloads"
          description="Download player_files.zip and read the installation.md. Download the player files and your preferred client version to start developing."
          linkText="Open Google Drive"
          href="https://drive.google.com/drive/folders/1TzzlKlM2wT8nvdzCBMrqZJGEs-V1wzsh?usp=sharing" // Add your Google Drive link here
        />

        <ResourceCard 
          icon={Youtube}
          title="YouTube Channel"
          description="Watch tutorials, stream VODs, and catch the latest match highlights."
          linkText="Watch Videos"
          href="https://www.youtube.com/@ByteFight-i3i" // Add your YouTube link here
          iconColor="text-destructive"
        />
      </section>


            {/* Main Documentation Link Card */}
      <Card className="bg-card border-2 border-border rounded-xl shadow-lg overflow-hidden transition-all hover:border-primary/50">
        <CardContent className="p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="flex items-start gap-5">
              <div className="p-4 rounded-xl bg-primary/10 shrink-0">
                <BookOpen className="w-10 h-10 text-primary" />
              </div>
              <div className="space-y-1">
                <h2 className="text-2xl font-bold text-foreground">
                  Game Documentation
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Read the complete guide for the current season, including technical specs and rules.
                </p>
              </div>
            </div>

            <Button
              asChild
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-md px-8 shrink-0"
            >
              <a href={docPath} target="_blank" rel="noopener noreferrer">
                Open Docs
                <ExternalLink className="w-4 h-4 ml-2" />
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>


    </div>
  );
}