'use client'
import React from 'react'
import ReactMarkdown from 'react-markdown'

// The markdown content as a string
const markdownContent = `
## Teams
* Users may compete in teams of up to 2 members. Head to Profile Icon > Find Team to create or join a team. Teams may be created at any time, but must be finalized by the submission deadline.
* Use the team code displayed in the team page to invite others to your team.

## Ranked Scrimmages
Ranked scrimmages will occur at set intervals throughout the day, and will use the submission that the user has marked. Users may also request unranked scrimmages against other players.

## Tournaments
* **Midseason Tournament** - March 23, 2025 (Streamed virtually @ 6-9PM)
* **Final Tournament** - April 6, 2025 (In-person w/ RSVP @ 6-9PM)

Submissions will lock at 3 PM on the Saturday prior to the tournament. Both tournaments will be in double-elimination format, with players playing multiple games as part of a match set. Seeding will be based on ranked ladder position prior to the tournament. Players will compete on a set of previously unreleased maps conforming to the game rules.

## Updates
Balance updates may occur to the game on a weekly basis, changing numbers in the rules.

## Prizes
To be awarded at the final tournament:
* **1st Place** - Two QK75 (barebones) mechanical keyboards, $150 toward your choice of keycaps and switches, Commemorative Plaque
* **2nd Place** - Two Bridge75 mechanical keyboards, Commemorative Plaque
* **3rd Place** - Commemorative Plaque
`

export function RulesMd() {
    return (
        <MarkdownWrapper content={markdownContent} />
    )
}



export function MarkdownWrapper({content}: {content: string}) {
    return (
        <div className="markdown-content">
          <ReactMarkdown 
            components={{
              h1: ({node, ...props}) => <h1 className="text-3xl font-bold mt-6 mb-4" {...props} />,
              h2: ({node, ...props}) => <h2 className="text-2xl font-semibold mt-5 mb-3" {...props} />,
              ul: ({node, ...props}) => <ul className="list-disc pl-6 mb-4" {...props} />,
              li: ({node, ...props}) => <li className="mb-1" {...props} />,
              p: ({node, ...props}) => <p className="mb-4" {...props} />
            }}
          >
            {content}
          </ReactMarkdown>
        </div>
      )
}