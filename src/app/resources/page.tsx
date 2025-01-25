import React from 'react'
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"
  

export default function ResourcesPage() {
    return (
        <div className="flex flex-col max-w-6xl px-8 mx-auto gap-8">
            <div className="flex flex-col gap-4">
                <div className="flex flex-row justify-between">
                <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl">
                    Resources
                </h1> 
                </div>
                <p className="leading-7">
                    Have any questions or dont know where to get started? This page has all the information you need.
                </p>
            </div>
            
            <div className="grid gap-8 md:grid-cols-2">
                {/* Getting Started */}
                <div className="bg-background border rounded-lg p-6 shadow-sm hover:scale-105 transition-transform duration-300">
                    <h2 className="text-2xl font-semibold mb-4">Getting Started</h2>
                    <ul className="space-y-3 text-muted-foreground">
                        <li>• Platform overview and basics</li>
                        <li>• Setting up your development environment</li>
                        <li>• Understanding the ranking system</li>
                        <li>• Creating your first submission</li>
                    </ul>
                </div>

                {/* Competitive Programming Tips */}
                <div className="bg-background border rounded-lg p-6 shadow-sm hover:scale-105 transition-transform duration-300">
                    <h2 className="text-2xl font-semibold mb-4">Competitive Programming Tips</h2>
                    <ul className="space-y-3 text-muted-foreground">
                        <li>• Time complexity and optimization</li>
                        <li>• Common algorithms and data structures</li>
                        <li>• Problem-solving strategies</li>
                        <li>• Best practices for clean code</li>
                    </ul>
                </div>

                {/* Learning Resources */}
                <div className="bg-background border rounded-lg p-6 shadow-sm hover:scale-105 transition-transform duration-300">
                    <h2 className="text-2xl font-semibold mb-4">Learning Resources</h2>
                    <ul className="space-y-3 text-muted-foreground">
                        <li>• Recommended books and courses</li>
                        <li>• Online learning platforms</li>
                        <li>• Practice problems and archives</li>
                        <li>• Video tutorials and workshops</li>
                    </ul>
                </div>

                {/* Community Guidelines */}
                <div className="bg-background border rounded-lg p-6 shadow-sm hover:scale-105 transition-transform duration-300">
                    <h2 className="text-2xl font-semibold mb-4">Community Guidelines</h2>
                    <ul className="space-y-3 text-muted-foreground">
                        <li>• Code of conduct</li>
                        <li>• Collaboration guidelines</li>
                        <li>• Discussion forum rules</li>
                        <li>• Reporting issues</li>
                    </ul>
                </div>

                {/* FAQ */}
                <div className="col-span-full">
                    <h2 className="text-2xl font-semibold mb-4">Frequently Asked Questions</h2>
                    <Accordion type="single" collapsible>
                        <AccordionItem value="item-1">
                        <AccordionTrigger>How is scoring calculated?</AccordionTrigger>
                        <AccordionContent>
                            Our scoring system considers solution correctness, time complexity, and code quality to determine rankings.
                        </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-2">
                        <AccordionTrigger>How do I join a team?</AccordionTrigger>
                        <AccordionContent>
                            You can create your own team or request to join an existing one through the teams page.
                        </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-3">
                        <AccordionTrigger>What languages are supported?</AccordionTrigger>
                        <AccordionContent>
                            We support multiple programming languages including Python, JavaScript, Java, and C++.
                        </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-4">
                        <AccordionTrigger>How often are new challenges added?</AccordionTrigger>
                        <AccordionContent>
                            New challenges are added weekly, with special events and tournaments scheduled monthly.
                        </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </div>
            </div>
        </div>
    )
}