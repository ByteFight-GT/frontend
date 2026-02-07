"use client"

import React from 'react';
import { useIsMobile } from '@/hooks/use-mobile';
import { CompetitionTable } from './CompetitionTable'
import { CompetitionMobile } from './mobile/CompetitionMobile'

export default function CompetitionsMain() {
    const isMobile = useIsMobile();

    return (
        <div>

            {isMobile? 
                <CompetitionMobile/> 
            :
                <CompetitionTable/>
            }
        </div>
    );
}

