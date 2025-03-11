'use client';

export default function AboutPage() {
    return (
        <div className="flex flex-col max-w-6xl px-8 mx-auto gap-8">
            <div className="flex flex-col gap-4">
                <div className="flex flex-row justify-between">
                <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl">
                    About
                </h1> 
                </div>
                <p className="leading-7">
                    Learn about what ByteFight is and our mission.
                </p>
            </div>
            
            <section className="space-y-6">
                <div className="bg-background border rounded-lg p-6 shadow-sm hover:scale-105 transition-transform duration-300">
                    <h2 className="text-2xl font-semibold mb-4">What is ByteFight?</h2>
                    <p className="text-muted-foreground">
                        ByteFight is a competitive programming platform where developers can challenge 
                        each other to solve coding problems. Our platform combines the thrill of 
                        competition with the joy of problem-solving.
                    </p>
                </div>

                <div className="bg-background border rounded-lg p-6 shadow-sm hover:scale-105 transition-transform duration-300">
                    <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
                    <p className="text-muted-foreground">
                        We aim to create an engaging environment where programmers of all skill levels 
                        can improve their coding abilities, learn from each other, and have fun while 
                        doing it.
                    </p>
                </div>

                <div className="bg-background border rounded-lg p-6 shadow-sm hover:scale-105 transition-transform duration-300">
                    <h2 className="text-2xl font-semibold mb-4">Features</h2>
                    <ul className="list-disc list-inside text-muted-foreground space-y-2">
                        <li>Real-time coding challenges</li>
                        <li>Competitive leaderboard system</li>
                        <li>Various difficulty levels</li>
                        <li>Community-driven problem sets</li>
                        <li>Performance tracking and analytics</li>
                    </ul>
                </div>
            </section>
        </div>
    );
}