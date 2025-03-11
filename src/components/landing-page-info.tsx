'use client';

import { CodeBlock } from '@/components/ui/code-block';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import Image from 'next/image';
import InfoBlock from '@/components/info-block';
import { useEffect } from "react";
import AOS from 'aos';
import 'aos/dist/aos.css';

const code = `from game import *
from collections.abc import Callable
import random
class PlayerController:
    # for the controller to read
    def init(self, time_left: Callable):
        return

    def bid(self, board:player_board.PlayerBoard, time_left: Callable):
        return 0

    def play(self, board:player_board.PlayerBoard, time_left: Callable):
        valid_moves = board.get_valid_moves()
        return random.choice(valid_moves)
      `;

export default function LandingPageInfo() {

    useEffect(() => {
        AOS.init({ disable: 'mobile' });
      }, []);

    return (
        <div className="px-6 text-center xl:text-left mt-4 md:mt-12 lg:mt-16 xl:mt-20">
            <div className="w-full pb-16 lg:pb-0 lg:min-h-[calc(100vh)] h-fit flex overflow-hidden items-center flex-col">
                <div className="w-full flex items-center justify-center gap-4 mt-4 sm:mt-8 flex-col sm:flex-row mb-4 z-10">
                    <p className="font-bold text-2xl md:text-3xl text-zinc-50 mb-2 sm:mb-6">Sponsored by</p>
                    <img src="/google.png" alt="Google" width={300} className="hover:scale-105 transition duration-300 hover:rotate-6" />
                </div>

                <div className="w-full flex m-4 gap-12 max-w-[1248px] flex-wrap justify-center mt-16">
                    <div data-aos="fade-right" data-aos-easing="ease-sine" data-aos-anchor-placement="center-bottom" data-aos-once="true" className="w-fit h-fit">
                        <InfoBlock title="What is ByteFight?" subheading="Basic Info" desc="ByteFight is a month-long coding competition where you will submit AI bots to play turn-based games on your behalf. Like chess.com but for programmers and with oppportunities to win big prizes and opportunities with corporate sponsors." />
                    </div>
                    <div data-aos="fade-left" data-aos-easing="ease-sine" data-aos-anchor-placement="center-bottom" data-aos-once="true" className="w-fit h-fit">
                        <InfoBlock title="Can I Play?" subheading="Getting Started" desc="ByteFight is open to all Georgia Tech students, ranging from beginners to experts alike. We will be hosting workshops to teach essential techniques for creating and iterating on your bots, so feel free to join even if you're new to coding!" />
                    </div>
                </div>

                <span className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-center mt-16 md:mt-20 lg:mt-24 text-zinc-400">2025 CHALLENGE</span>
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-amber-400 font-bold text-center mt-2">Snake Game</h2>

                <div className="w-screen border-t-2 border-zinc-900 pt-8 flex flex-col xl:flex-row m-4 gap-12 max-w-[1248px] flex-wrap justify-center items-center xl:items-start xl:justify-between mt-12 md:mt-16 lg:mt-20">
                    <h2 className="text-4xl sm:text-5xl md:text-6xl text-zinc-50 max-w-xs sm:max-w-lg leading-tight font-light">Build A <span className="text-amber-400 font-normal">Snake Bot</span> with Two Functions</h2>
                    <div data-aos="fade-left" data-aos-easing="ease-sine" data-aos-anchor-placement="center-bottom" data-aos-once="true" className="max-w-sm sm:max-w-xl md:max-w-2xl">
                        <CodeBlock
                            language="python"
                            filename="PlayerController.py"
                            highlightLines={[9, 12]}
                            code={code}
                        />
                    </div>
                </div>

                <div className="border-t-2 border-zinc-900 pt-8 w-full flex flex-col xl:flex-row m-4 gap-12 max-w-[1248px] flex-wrap justify-center items-center xl:items-start xl:justify-between mt-16 md:mt-20 lg:mt-24">
                    <h2 className="text-4xl sm:text-5xl md:text-6xl text-zinc-50 max-w-xl leading-tight font-light">Play Against Other Bots in <span className="text-amber-400 font-normal">Hourly Matches</span></h2>

                    <div data-aos="fade-left" data-aos-easing="ease-sine" data-aos-anchor-placement="center-bottom" data-aos-once="true" className="w-fit flex gap-6">
                        <video height={460} width={460} autoPlay muted loop preload="none">
                            <source src="/snakeexample.mp4" type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                    </div>
                </div>

                <div className="border-t-2 border-zinc-900 pt-8 w-full flex m-4 gap-12 max-w-[1248px] flex-wrap justify-center xl:justify-between mt-16 md:mt-20 xl:mt-24">
                    <h2 className="text-4xl sm:text-5xl md:text-6xl text-zinc-50 max-w-[31rem] leading-tight font-light">Compete For <span className="text-amber-400 font-normal">$1000</span> in Prizes</h2>
                    <div data-aos="fade-left" data-aos-easing="ease-sine" data-aos-anchor-placement="center-bottom" data-aos-once="true" className="max-w-[39rem] w-full text-zinc-50">
                        <Accordion type="single" collapsible defaultValue="first-place">
                            <AccordionItem value="first-place">
                                <AccordionTrigger>1st Place (~$750 value)</AccordionTrigger>
                                <AccordionContent>
                                    <p>2 QK75N Mechanical Keyboards (barebones)</p>
                                    <p>Up to $150 toward keycaps and switches</p>
                                    <p>Commemorative Plaque</p>
                                </AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="second-place">
                                <AccordionTrigger>2nd Place (~$250 value)</AccordionTrigger>
                                <AccordionContent>
                                    <p>2 Bridge75 Keyboards (prebuilt)</p>
                                    <p>Commemorative Plaque</p>
                                </AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="third-place">
                                <AccordionTrigger>3rd Place</AccordionTrigger>
                                <AccordionContent>
                                    <p>Commemorative Plaque</p>
                                </AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="fourth-to-eighth">
                                <AccordionTrigger>4th - 8th Place</AccordionTrigger>
                                <AccordionContent>
                                    <p>Signed awards from the College of Computing</p>
                                </AccordionContent>
                            </AccordionItem>
                        </Accordion>
                    </div>
                </div>

                <h2 className="text-2xl sm:text-3xl md:text-4xl text-zinc-50 text-center mt-12 md:mt-20 mb-12">Hosted By</h2>
                <div className="flex flex-row justify-center space-x-16">
                    <a href="/">
                        <Image src="/logo.png" width={264} height={204} alt="bytefight" className="hover:cursor-pointer hover:scale-105 transition duration-300 hover:-rotate-6" />
                    </a>
                    <a href="https://www.instagram.com/aigatech/">
                        <Image src="/aigt.png" width={240} height={240} alt="aigt" className="hover:cursor-pointer hover:scale-105 transition duration-300 hover:rotate-6" />
                    </a>
                </div>
            </div>
        </div>
    );
}