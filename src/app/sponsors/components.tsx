'use client'

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function TieredSponsors() {
  const sponsors = {
      "Tier 1 Sponsors": [
          { name: "Sponsor A", description: "Premium sponsor with exclusive benefits." },
          { name: "Sponsor B", description: "Leading industry partner with top-tier exposure." }
      ],
      "Tier 2 Sponsors": [
          { name: "Sponsor C", description: "Strong supporter with great brand visibility." },
          { name: "Sponsor D", description: "Committed partner helping us grow." }
      ],
      "Tier 3 Sponsors": [
          { name: "Sponsor E", description: "Community-focused contributor." },
          { name: "Sponsor F", description: "Emerging partner making an impact." }
      ]
  };

  return (
      <div className="flex flex-col gap-16">
          {Object.entries(sponsors).map(([tier, sponsors]) => (
              <div key={tier} className="flex flex-col gap-8 items-center">
                  <h2 className="text-3xl font-semibold">{tier}</h2>
                  <div className="flex flex-col md:flex-row gap-4 w-full">
                      {sponsors.map((sponsor, index) => (
                          <Card key={index} className="p-4 w-full">
                              <CardHeader>
                                  <CardTitle>{sponsor.name}</CardTitle>
                              </CardHeader>
                              <CardContent>
                                  <p>{sponsor.description}</p>
                              </CardContent>
                          </Card>
                      ))}
                  </div>
              </div>
          ))}
      </div>
  );
}
