'use client'
import React, { useEffect, useState } from 'react'
import MarkdownWrapper from '@/components/MarkdownWrapper'
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
  } from "@/components/ui/accordion"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFileAlt } from '@fortawesome/free-solid-svg-icons';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { Download } from 'lucide-react';
import {
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    Dialog,
    DialogTrigger
  } from "@/components/ui/dialog"
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
  } from "@/components/ui/select"
  import { Label } from '@/components/ui/label';

// The markdown content as a string


async function fetchMarkdown(filePath: string): Promise<string> {
    const response = await fetch(filePath);
    return response.text();
}

export function InstallationMd() {
    const [content, setContent] = useState('');

    useEffect(() => {
        fetchMarkdown('/md-files/installation.md').then(setContent);
    }, []);


return (
    <MarkdownWrapper content={content} />
  )
}

export function CompetitonRulesMd() {
    const [content, setContent] = useState('');

    useEffect(() => {
        fetchMarkdown('/md-files/competitionRules.md').then(setContent);
    }, []);

    return (
      <MarkdownWrapper content={content} />
    )
  }

export function GameRulesMd() {
    const [content, setContent] = useState('');
    
    useEffect(() => {
        fetchMarkdown('/md-files/gameRules.md').then(setContent);
    }
    , []);

    return (
        <MarkdownWrapper content={content} />
    )    
}

export function InfoAccordion() {
    return (        <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="item-1">
            <AccordionTrigger><h1 className="text-2xl font-bold">Snake Game Rules</h1></AccordionTrigger>
            <AccordionContent>
            <GameRulesMd />
            </AccordionContent>
            </AccordionItem> 
        <AccordionItem value="item-2">
            <AccordionTrigger><h1 className="text-2xl font-bold">Competition Rules</h1></AccordionTrigger>
            <AccordionContent>
            <CompetitonRulesMd />
            </AccordionContent>
            </AccordionItem>      
            <AccordionItem value="item-3">
            <AccordionTrigger><h1 className="text-2xl font-bold">Install Instructions</h1></AccordionTrigger>
            <AccordionContent>
            <InstallationMd />
            </AccordionContent>
            </AccordionItem>     
        </Accordion>)
}

export function DocsButton() {
    const router = useRouter()

    const routeToDocs = () => {
        router.push("/game-docs/index.html")
    }

    return (   
    <Button variant={"secondary"} onClick={routeToDocs}>
            Documentation <FontAwesomeIcon icon={faFileAlt} className="mr-2" /> 
      </Button>)
}

export function InstallButton() {
        const [error, setError] = useState<string | null>(null);        
        const [os, setOs] = useState<string | null>(null);
        const [isDialogOpen, setIsDialogOpen] = useState(false);    

    async function handleInstall(filePath: string) {
        try {
        const response = await fetch(`/api/generateSignedUrl?path=${encodeURIComponent(filePath)}`);
        const data = await response.json();
    
        if (response.ok) {
        window.open(data.url, "_blank");
        } else {
        setError(data.error || "Failed to generate download link.");
        }
    } catch (error) {
        console.error("Error fetching signed URL:", error);
        setError("Failed to generate download link.");
    }
    }

    return (
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
                <Button onClick={() => setIsDialogOpen(true)}>
                Download<Download/>
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Installation</DialogTitle>
                    <DialogDescription>
                        Please Downlaod the Client and Game
                    </DialogDescription>
                </DialogHeader>
                <Label>
                    Operating System
                </Label>
                <Select onValueChange={setOs}>
                    <SelectTrigger>
                        <SelectValue placeholder="Select Your Operating System"/>
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup>
                            <SelectItem value="Windows">Windows</SelectItem>
                            <SelectItem value="Mac Silicon">Mac Silicon</SelectItem>
                            <SelectItem value="Linux">Linux</SelectItem>
                            <SelectItem value="Unbuilt">Unbuilt</SelectItem>
                        </SelectGroup>
                    </SelectContent>
                </Select>
                { os && 
                <div className='flex flex-row gap-4 justify-center'>
                    <Button onClick={() => handleInstall(`clients/${os}.zip`)}>{os} Client<Download/></Button> 
                    <Button onClick={() => handleInstall(`clients/Game.zip`)}>Game<Download/></Button>``
                </div>
                }                        

            </DialogContent>            
        </Dialog>

    )
}
