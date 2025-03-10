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
    <Button onClick={routeToDocs}>
            Documentation <FontAwesomeIcon icon={faFileAlt} className="mr-2" /> 
      </Button>)
}
