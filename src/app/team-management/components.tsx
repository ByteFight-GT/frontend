import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {Input} from "@/components/ui/input";
import {Button} from "@/components/ui/button";

export function TeamInfoCard() {
  return (
    <Card className='md:w-1/2 '>
    <CardHeader>
        <CardTitle>Create Team <span className="text-red"></span></CardTitle>
    </CardHeader>
    <CardContent>
    <p>Team Name<span className="text-red-400">*</span></p>
    <Input placeholder="Enter Team Name" />
    <Button className="mt-5">Create Team</Button>
    </CardContent>
</Card>

  )
}

export function StatsCard() {
        return (<Card className='md:w-1/2 md:ml-4 md:mt-0 mt-4'>
                    <CardHeader>

                        <CardTitle>Join Team</CardTitle>
                    </CardHeader>
                    <CardContent>
                    <p>Team Name<span className="text-red-400">*</span></p>
                    <Input placeholder="Enter Team Name" />
                    <p className="mt-5">Team Code<span className="text-red-400">*</span></p>
                        <Input placeholder="Enter Team Code" />
                        <Button className="mt-5">Join Team</Button>
                    </CardContent>
                </Card>
        );
}
