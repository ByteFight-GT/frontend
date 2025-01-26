'use client'

import React from 'react'
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from 'next/image';
import { Badge } from "@/components/ui/badge";

interface UserInfoCardProps {
    player: any
}

export function UserInfoCard({player}: UserInfoCardProps) {
  return (
    <Card>
        <CardHeader>
            <CardTitle>User Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
            <div>
                <Image src={'/user_logo.png'} width={64} height={64} alt={'profile.png'} >

                </Image>
            </div>
            <div>
                <p className="text-sm text-muted-foreground">Name</p>
                <p className="text-lg font-medium">{player.name}</p>
            </div>
            <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="text-lg font-medium">{player.email}</p>
            </div>
            <div>
                <p className="text-sm text-muted-foreground">Member Since</p>
                <p className="text-lg font-medium">{new Date(player.creationDateTime).toLocaleDateString()}</p>
            </div>
            <Button>Edit Profile</Button>
        </CardContent>
    </Card>
  )
}

interface TeamInfoProps {
    team: any
}

export function TeamInfoCard({team}: TeamInfoProps) {
    return (
        <Card>
        <CardHeader>
            <CardTitle>Team Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
            <div>
                <p className="text-sm text-muted-foreground">Team Name</p>
                <p className="text-lg font-medium">{team.name}</p>
            </div>
            <div>
                <p className="text-sm text-muted-foreground">Creation Date</p>
                <p className="text-lg font-medium">{new Date(team.creationDateTime).toLocaleDateString()}</p>
            </div>
            <div>
                <p className="text-sm text-muted-foreground">Glicko</p>
                <p className="text-lg font-medium">{team.glicko}</p>
            </div>
            <div>
                <p className="text-sm text-muted-foreground">Matches Played</p>
                <p className="text-lg font-medium">{team.matchesPlayed}</p>
            </div>
            <div>
                <p className="text-sm text-muted-foreground">Matches Won</p>
                <p className="text-lg font-medium">{team.numberWins}</p>
            </div>
            <div>
                <p className="text-sm text-muted-foreground">Matches Lost</p>
                <p className="text-lg font-medium">{team.numberLosses}</p>
            </div>
            <div>
                <p className="text-sm text-muted-foreground">Matches Drawn</p>
                <p className="text-lg font-medium">{team.numberDraws}</p>
            </div>
            <div>
                <p className="text-sm text-muted-foreground">Quote</p>
                <p className="text-lg font-medium">{team.quote}</p>
            </div>
            <Button onClick={() => window.location.href = '/team'}>Edit Team</Button>
        </CardContent>
    </Card>
    )
}

export function AchievementsCard({player}: UserInfoCardProps) {
    return (<Card className="md:col-span-2">
        <CardHeader>
            <CardTitle>Tags</CardTitle>
        </CardHeader>
        <CardContent>
            <div className="flex flex-wrap gap-2">
                {player.badges.map((badge: string) => (
                    <Badge key={badge} variant="secondary">
                        {badge}
                    </Badge>
                ))}
            </div>
        </CardContent>
    </Card>)
}