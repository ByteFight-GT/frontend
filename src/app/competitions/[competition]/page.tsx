'use server'

import { createClient } from "@/utils/server";
import { SubmissionForm } from "../components";
import { getTeam } from "@/api/get";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { redirect } from "next/navigation";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

interface CompetitionPageProps {
  params: Promise<{ competition: string }>;
}

export default async function CompetitionDetailsPage({params}: CompetitionPageProps) {
  const { competition } = await params

  const supabase = await createClient();
    
  const {
    data: { session },
  } = await supabase.auth.getSession();

  let team;

  if (session) {
    team = await getTeam(session.access_token);
  }

  let status = "No Team";
  let hasSubmission = false;

  if (session) {
    const team = await getTeam(session.access_token);
    if (team.currentSubmissionDTO) {
      hasSubmission = true
      status = team.currentSubmissionDTO.validity;
    } else {
      status = "No Submission";
    }
  }
    

  return (
    <div className="flex flex-col max-w-6xl px-8 mx-auto gap-8">
      {/* <Breadcrumb> */}
      {/* <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/competitions">
              Competitions and Events
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{competition}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList> */}
      {/* </Breadcrumb> */}
      <h1 className="mx-auto scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl">
        Compete
      </h1>
      <div className="border-solid border-white border-2 w-1/2 mx-auto flex flex-col items-center rounded-lg ">
        <p className="text-4xl m-5"> Snake:</p>
        <div className="flex flex-col gap-4 m-5">
          <div className="flex flex-row justify-between">
            <div className="flex flex-row gap-4">
              {team &&
                hasSubmission ?
                <Button asChild variant="outline">
                  <Link href={`${competition}/submission`}>
                    View Submission
                  </Link>
                </Button>
                :
                <SubmissionForm competition={competition} team={team} jwt={session?.access_token} />
              }
            </div>
          </div>

        </div>
        {/* <p className="leading-7">
          Learn more about this competition, and submit your bot.
        </p> */}
      </div>
      <div className="flex flex-col gap-4 mb-20">
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="item-1">
            <AccordionTrigger><h1 className="text-4xl font-bold">ByteFight 2025: Competition Rules</h1></AccordionTrigger>
            <AccordionContent>
              <div className="flex flex-col gap-4">

                <h2 className="text-3xl font-semibold">Teams</h2>
                <p className="text-lg">Users may compete in teams of up to 2 members.</p>

                <h2 className="text-3xl font-semibold">Ranked Scrimmages</h2>
                <p className="text-lg">Ranked scrimmages will occur at set intervals throughout the day, and will use the submission that the user has marked. Users may also request unranked scrimmages against other players.</p>

                <h2 className="text-3xl font-semibold">Tournaments</h2>
                <ul className="list-disc pl-5 space-y-2">
                  <li><strong>Midseason Tournament</strong> - March 23, 2025 (Streamed virtually)</li>
                  <li><strong>Final Tournament</strong> - April 9, 2025 (In-person w/ RSVP @ IC 103)</li>
                </ul>
                <p className="text-lg">Submissions will lock at 3 PM on the Saturday prior to the tournament. Both tournaments will be in double-elimination format, with players playing multiple games as part of a match set. Seeding will be based on ranked ladder position prior to the tournament. Players will compete on a set of previously unreleased maps conforming to the game rules.</p>
                <p className="text-lg">Balance updates may occur to the game following the Midseason tournament.</p>

                <h2 className="text-3xl font-semibold">Prizes</h2>
                <p className="text-lg">At the final tournament:</p>
                <ul className="list-disc pl-5 space-y-2">
                  <li><strong>1st Place</strong> - Two Nintendo Switch 2s (Pre-order), ByteFight Banner</li>
                  <li><strong>2nd Place</strong> - Two Apple Airpods, Commemorative Plaque</li>
                  <li><strong>3rd Place</strong> - Commemorative Plaque</li>
                </ul>
                <p className="text-lg"><strong>1st-8th Place</strong> - All members of teams from 1st-8th will have the opportunity to be included as part of the ByteFight 2025 Resume Book that will be given to our sponsors' technical recruiters.</p>
              </div>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger> <h1 className="text-4xl font-bold">ByteFight 2025: Snake</h1></AccordionTrigger>
            <AccordionContent>
              <div className="flex flex-col gap-4">


                <p className="text-lg">Welcome to Georgia Tech's inaugural ByteFight competition! In the distant future, the digital world is overrun with hyper-intelligent cyber-serpents. They hurtle across the neon landscape in a scramble for domination, constrained only by their programmed protocols: Consume. Grow. Survive.</p>

                <p className="text-xl font-semibold">This is <strong>ByteFight 2025: Snake</strong>.</p>

                <h2 className="text-3xl font-semibold">Getting Started</h2>
                <p className="text-lg"><strong>Download our client:</strong></p>

                <h3 className="text-2xl font-semibold">Setting up an IDE</h3>
                <p className="text-lg">For the inaugural season of ByteFight we will only be supporting Python.</p>

                <h4 className="text-xl font-semibold">VS Code:</h4>
                <p className="text-lg">Instructions for setting up VS Code...</p>

                <h4 className="text-xl font-semibold">PyCharm:</h4>
                <p className="text-lg">Instructions for setting up PyCharm...</p>

                <h2 className="text-3xl font-semibold">Game Rules</h2>
                <p className="text-lg">In <strong>ByteFight 2025: Snake</strong>, you will outmaneuver, outwit, and outlast your opponents to claim victory in our online arena.</p>

                <h3 className="text-2xl font-semibold">How to win the game:</h3>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Your opponent makes an <em>invalid move</em></li>
                  <li>Your opponent's total length is less than the minimum size (2) at any point during the game</li>
                  <li>Your opponent runs out of time</li>
                  <li>Your opponent's program crashes</li>
                  <li>Win by tiebreak</li>
                </ul>

                <p className="text-lg">An invalid move consists of any move that decreases a snake's length below 2 or moves it into a wall or part of a snake.</p>

                <h3 className="text-2xl font-semibold">Tiebreak:</h3>
                <p className="text-lg">Tiebreaks occur if the turn count reaches 2000 and are determined in the following order:</p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Whichever team has eaten more apples</li>
                  <li>Whichever team has the snake with the longer length at the end</li>
                  <li>If the above tiebreaks both don't work, the game is a tie.</li>
                </ul>

                <h3 className="text-2xl font-semibold">Terminology:</h3>
                <ul className="list-disc pl-5 space-y-2">
                  <li><strong>Action</strong> - Either performing a <em>move</em> or placing a <em>trap</em>.</li>
                  <li><strong>Move</strong> - A move is a single cardinal or intercardinal direction, represented by an enum. See `game.enums.Action` for more.</li>
                  <li><strong>Trap</strong> - A trap is an object in the game that when consumed will decrease length by 1.</li>
                  <li><strong>Length</strong> - How long a snake is, including length that has been queued but not actualized on the map.</li>
                  <li><strong>Turn</strong> - An entire turn is a single action or a series of actions (in the form of a list or array), consisting of at least one move.</li>
                </ul>

                <h3 className="text-2xl font-semibold">Apples:</h3>
                <p className="text-lg">Whenever the snake head moves onto a cell with an apple, the snake will gain 5 length. This five length will be "queued" and will accrue on the map over the next 5 moves made by the player. While this length is accruing on the map, the player's tail will not move. Any "queued" length is still counted as part of the snake's length and will be sacrificed first in the event a player makes multiple moves on their turn or triggers a trap.</p>

                <h3 className="text-2xl font-semibold">Moves:</h3>
                <p className="text-lg">Snakes must move at least once on their turn. Snakes can move in directions that are at most 90 degrees away from the direction they are currently facing. Moving in a direction will face you in that direction. For example if a snake is currently facing north, on its next move it can move west, northwest, north, northeast, and east. Players can move in any direction if they have not taken a move yet during the game.</p>
                <p className="text-lg">The first move a snake takes on its turn, it will first lose 1 length at its tail, then gain 1 length at the new head position, preserving its total length. Every subsequent move during the turn will increase the sacrifice <strong>+2</strong>. So, the first move on a turn will sacrifice a total of zero length. The next move on the turn will sacrifice 3 length at the tail and gain 1 at the head, for a total of 2 length lost. The next move on the turn will sacrifice 5 length at the tail and gain 1 length at the head, for a total of 4 length lost.</p>

                <h3 className="text-2xl font-semibold">Traps:</h3>
                <p className="text-lg">A snake can sacrifice one of its length as an action to leave behind a trap at its current tail. Only unqueued length (not including a snake's head) may be used to leave a trap. For example, if your snake occupies one physical square but had 4 length queued, you would not be able to leave a trap. Traps last for 50 turns following placement.</p>
                <p className="text-lg">In the event that the opposing snake moves onto a square containing one of your traps, they will lose 1 length.</p>
                <p className="text-lg">In the event that your snake moves onto a square containing one of your traps, the trap's lifetime will be refreshed and it will last another 50 rounds.</p>

                <h3 className="text-2xl font-semibold">The Map:</h3>
                <p className="text-lg">Maps will be either vertically, horizontally, or rotationally symmetric. Map dimensions will be, at smallest, 8x8 and at largest 64x64. A set number of apples (1-7) will spawn at set turn intervals (10-200, always odd). Where and when apples will spawn will be known to players at the beginning of the game.</p>
                <p className="text-lg">Cells may have any of the following:</p>
                <ul className="list-disc pl-5 space-y-2">
                  <li><strong>Wall:</strong> An impassable tile that snakes cannot move into. Cannot contain anything else.</li>
                  <li><strong>Apple:</strong> Spawn every 50-150 turns.</li>
                  <li><strong>Snake:</strong> The player’s snake.</li>
                  <li><strong>Trap:</strong> A trap left by a snake.</li>
                </ul>

                <h3 className="text-2xl font-semibold">Decay:</h3>
                <p className="text-lg">After 1000 turns, snakes become infected with the logic plague, causing them to <strong>decay</strong>. Snakes will lose 1 length every 10 turns at the beginning of their turn. At 1700 turns, this rate increases to every 5 turns. At 1900 turns, this rate increases to every turn.</p>

                <h3 className="text-2xl font-semibold">First Move:</h3>
                <p className="text-lg">Players will bid length at the beginning of the game to have the first move. Whoever bids higher will have the bid applied to them (they will lose length equal to how much they bid). Nothing will happen for the person who loses the bid. If both players bid the same amount, the person who wins the bid is decided by a coin toss.</p>

                <h2 className="text-3xl font-semibold">How to Play</h2>

                <h3 className="text-2xl font-semibold">Playing the game:</h3>
                <p className="text-lg">Players will be given a <code>player_board</code> instance, a copy of the main board through which they can visualize and interact with the game. You can use any of the classes in the <code>game</code> module such as <code>game_queue</code>, <code>snake</code>, <code>board</code>, or <code>enums</code>. Be careful, though - you can safely read any of the variables of the classes, but we recommend you use our methods to mutate the boards because accidentally breaking references of classes to their variables may lead to unexpected behavior. See our documentation for more.</p>

                <h3 className="text-2xl font-semibold">Resource Limitations:</h3>
                <p className="text-lg">In ranked, tournament, and scrimmage matches, your team will be allotted a total of <strong>TODO HERE: NUMBER OF SECONDS ON CHESS CLOCK</strong> for all your moves, measured as the amount of time your main user process remains on the CPU before returning a move. Timing is done in chess-clock format: the moment your turn ends, your opponent's time starts ticking. You can retrieve how much time you have left via a function passed to your player, and how much time your opponent has left via retrieving it from <code>player_board</code>.</p>

                <p className="text-lg">You will be guaranteed 90-99% of CPU time on <strong>TODO HERE: NUMBER OF CORES</strong> logical cores of a hyperthreaded Core i7-10750H. You are allotted at most <strong>TODO HERE: DESCRIBE AMOUNT OF RAM AVAILABLE</strong> of RAM - exceeding this amount will throw a <code>MemoryError</code>.</p>

                <p className="text-lg">At the end of your turn, your player processes along with any subprocesses you created will be paused to give your opponent full compute time, so make sure calculation on all threads/processes you create are complete/pausable at the time of creation.</p>

                <p className="text-lg">You will be provided a local client to develop, test, and debug your code. This local client, for the most part, does not take into account resource limitations that will apply to you during the final competition. The local client measures time used based on wall clock time, and provides you an abundance of time for your turns to execute, which will not be the case for the games on our server. We suggest that if you want to test time-based performance limitations, you first ensure your code works, then submit scrimmages against yourself to our servers (note that these are rate-limited).</p>

                <p className="text-lg">We recommend if you want code parallelization to use Python's <code>multiprocessing</code> or <code>numpy</code> vectorization.</p>

                <h3 className="text-2xl font-semibold">Libraries:</h3>
                <p className="text-lg">For this first competition, we are only allowing access to Python standard libraries and <code>numpy</code>. If you want another library feel free to submit a request, and the development team will consider adding it to the next iteration of the engine.</p>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>


      </div>
    </div>
  )
}