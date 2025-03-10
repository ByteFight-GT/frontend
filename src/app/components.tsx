"use client"

import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCalendarDays, faCircleArrowDown } from '@fortawesome/free-solid-svg-icons';
import SignupButton from "@/components/signup-button";
import ProfileButton from '@/components/profile-button';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from 'next/image'
import SponsorButton from '@/components/sponsor-button';
import { CodeBlock }from '@/components/ui/code-block';
import useSWR from 'swr';
import { getNumberPlayedMatches, getNumberPlayers } from '@/api/get';
import SlotCounter from 'react-slot-counter';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

interface SessionProps {
    session: any;
}

export function Hero({session}:SessionProps) {
    const { data: count, error: countError } = useSWR('/api/v1/player/public/count', () => getNumberPlayers());
    const { data : matchCount, error: matchCountError} = useSWR('/api/v1/match/public/count', () => getNumberPlayedMatches());
    return (
       <section className="w-full bg-background flex items-start justify-center h-full md:h-screen pb-24 md:pb-0 md:-mt-12 ">
         <div className="container mx-auto h-full flex items-center">
           <div className="flex flex-col md:flex-row items-center w-full">
             <div className="flex flex-col space-y-4 text-center md:text-left md:w-1/2">
               <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
                 Welcome to <span className="text-yellow-400">ByteFight</span>
               </h1>
               <p className="max-w-[700px] text-muted-foreground md:text-xl">
               Your gateway at <span className="text-yellow-400">Georgia Tech</span> to Git Gud at algorithms and<br className="hidden md:block" /> compete for glory.
               </p>
               <div className="flex items-center space-x-4">
                 <FontAwesomeIcon icon={faCalendarDays} className="text-small" />
                 <div className="font-bold">March 10th - April 6th</div>
                 <ProfileOrSignUpButton session={session} />                                 
               </div>
                <div className="flex flex-row space-x-8">
                    <div> 
                        <div className='text-4xl'>
                            <SlotCounter value={count? count: 0}/>
                        </div>
                        <div className="text-muted-foreground text-sm">players</div>
                        </div>
                     <div>
                        <div className='text-4xl'>
                            {/* temporary before comp start */}
                            <SlotCounter value={matchCount? matchCount :0}/>
                        </div>
                        <div className="text-muted-foreground text-sm">matches played</div>

                        </div>                                            
                </div>
             </div>
             <div className=" md:w-1/2 flex justify-center items-center mt-8">
               <video height={480} width={480} autoPlay muted loop preload="none">
                 <source src="/snakeexample.mp4" type="video/mp4" />
                 Your browser does not support the video tag.
               </video>
             </div>
           </div>
         </div>
       </section>
    );
   }




export function Hosts() {
    return (
        <section className="w-full bg-background flex items-center justify-center h-full pb-24">
            <div className = "container mx-auto">
                <div className="font-bold text-3xl text-center justify-center mb-8">
                    Cohosts
                </div>
                <div className="flex flex-row justify-center space-x-16">                     
                    <Image src="/logo.png" width={220} height={170} alt="bytefight"/>                                            
                    <a href="https://www.instagram.com/aigatech/">
                    <Image src="/aigt.png" width={200} height={200} alt="aigt"/>                    
                    </a>
                </div>
            </div>
        </section>

    )
}
export function Sponsors() {
    return (
        <section className="w-full bg-background flex items-center justify-center h-full pb-24">
            <div className = "container mx-auto">
                <div className="flex flex-col md:flex-row items-center justify-center mb-8 gap-4 ">
                    <p className='font-bold text-3xl text-center'>Sponsored by</p>
                    <Image src="/google.png" width={220} height={170} alt="google"/>   
                </div>                                                         
            </div>
        </section>

    )
}

export function About({session}: SessionProps) {
    const scrollToGetStarted = () => {
        const element = document.getElementById("getStartedSection");
        if (!element) return;
        const offset = -80;
        const y = element.getBoundingClientRect().top + window.pageYOffset + offset;
        window.scrollTo({ top: y, behavior: 'smooth' });
    };

    return (
    <section className="w-full bg-background flex flex-col items-center justify-center w-full h-full pb-24">
        <div className="container justify-between mx-auto flex flex-col pt-4 pb-4 md:flex-row mb-12">
        <Card className="w-screen md:w-[350px] ">
                <CardHeader> 
                    <CardTitle>
                        What is <span className="text-yellow-400">ByteFight</span>?
                    </CardTitle>    
                </CardHeader>   
                <CardContent className='space-y-4'>
                    <p>                      
                    ByteFight is a month-long coding competition where you will submit AI bots to play turn-based games on your behalf. 
                    Like chess.com but for programmers and with oppportunities to win big <span className="text-yellow-400">prizes</span>  and <span className="text-yellow-400">opportunities</span> with corporate sponsors.  
                    </p>
                    <div className="pt-2">
                    <ProfileOrSignUpButton session={session}/>
                    </div>
                </CardContent>
            </Card>
            <Card className="w-screen md:w-[350px] ">
                <CardHeader> 
                    <CardTitle>
                        Can I play?
                    </CardTitle>    
                </CardHeader>   
                <CardContent className='space-y-4 items-ce3nter'>
                    <p>ByteFight is open to all <span className="text-yellow-400">Georgia Tech</span>  students ranging from <span className="text-yellow-400">any</span> experience level.</p>                
                    <p>We will be hosting workshops to teach essential techniques for creating and iterating on your bots </p>
                    <div className="flex justify-center items-center">
                    <button onClick={scrollToGetStarted}>
                    <FontAwesomeIcon icon={faCircleArrowDown} size="2x" className="transition-transform transform hover:scale-125 pt-2" />
                    </button>
                    </div>
                </CardContent>
            </Card>
            <Card className="w-screen md:w-[350px] ">
                <CardHeader> 
                    <CardTitle>
                        Interested in Sponsoring?
                    </CardTitle>    
                </CardHeader>   
                <CardContent className='space-y-4'>
                    <p>ByteFight is a great opportunity for corporate sponsors to get involved with the Georgia Tech community and source top talent.</p>            
                    <SponsorButton/>
                </CardContent>
            </Card>
        </div>    
    </section>
    );
}

export function GetStarted() {    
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

      return (
        <div id="getStartedSection" className="mx-auto w-full md:px-24 pb-32">
         <div className='flex-col md:flex md:flex-row md:items-center md:justify-center space-y-4 md:space-y-0 w-screen md:w-full '>
            <div className="text-4xl font-bold text-center md:text-left md:flex-1">
                <p>Build Your Snake Bot With <span className="text-yellow-400">Two</span> Functions</p>                 
            </div>
           <div className="md:p-2 md:flex-1">
             <CodeBlock
               language="python"
               filename="PlayerController.py"
               highlightLines={[9, 12]}
               code={code}
             />
           </div>
         </div>
        </div>
        );
}

export function Prizes() {    

    return (
    <div id="prizesSection" className="mx-auto w-full md:px-24 pb-32">
        <div className='flex-col md:flex md:flex-row md:items-center md:justify-center space-y-4 md:space-y-0 w-screen md:w-full'>
        <div className=" md:text-left md:flex-1">
            <p className='text-4xl font-bold pb-8'>Compete for <span className="text-yellow-400">$1000</span> in Prizes</p>
            <Accordion type="single" collapsible className='pr-8' defaultValue="first-place">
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
        <div className="md:p-2 md:flex-1 flex justify-center">
            <Image 
                src="/QK75N.webp" 
                alt="QK75N"
                width={600}
                height={338}
                className='rounded-xl'
            />
        </div>
        </div>
    </div>
    );
}

export function ProfileOrSignUpButton({session}:SessionProps) {
    return (
        <>
        {session ? <ProfileButton/> : <SignupButton/>}
        </>
    )
}



