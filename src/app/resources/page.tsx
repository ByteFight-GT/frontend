import React from 'react'

export default function ResourcesPage() {
    return (
        <div className="min-h-screen p-8 max-w-6xl mx-auto">
            <h1 className="text-4xl font-bold mb-8 text-yellow-400">ByteFight Resources</h1>
            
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
                <div className="bg-background border rounded-lg p-6 shadow-sm col-span-full hover:scale-105 transition-transform duration-300">
                    <h2 className="text-2xl font-semibold mb-4">Frequently Asked Questions</h2>
                    <div className="grid gap-4 md:grid-cols-2">
                        <div>
                            <h3 className="font-medium mb-2">How is scoring calculated?</h3>
                            <p className="text-muted-foreground">Our scoring system considers solution correctness, time complexity, and code quality to determine rankings.</p>
                        </div>
                        <div>
                            <h3 className="font-medium mb-2">How do I join a team?</h3>
                            <p className="text-muted-foreground">You can create your own team or request to join an existing one through the teams page.</p>
                        </div>
                        <div>
                            <h3 className="font-medium mb-2">What languages are supported?</h3>
                            <p className="text-muted-foreground">We support multiple programming languages including Python, JavaScript, Java, and C++.</p>
                        </div>
                        <div>
                            <h3 className="font-medium mb-2">How often are new challenges added?</h3>
                            <p className="text-muted-foreground">New challenges are added weekly, with special events and tournaments scheduled monthly.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}