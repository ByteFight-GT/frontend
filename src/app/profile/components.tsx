'use client'

import React from 'react'
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useEffect } from 'react';
import { Badge } from "@/components/ui/badge";
import { getPlayer, getTeam } from '@/api/get';
import useSWR from 'swr'
import Link from 'next/link';

interface UserInfoCardProps {
    session: any
}

interface Player {
    name: string,
    email: string,
    creationDateTime: string,
    badges: string[]
}

export function UserInfoCard({session}: UserInfoCardProps) {
    const { data: player, error } = useSWR('/api/v1/player/me', () => getPlayer(session.access_token));

    if (error) return <div>Error loading user data</div>;
    if (!player) return <div>Loading...</div>;
    
    return (
        <Card>
            <CardHeader>
                <CardTitle>User Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div>
                    {/* <Image src={'/user_logo.png'} width={64} height={64} alt={'profile.png'} >
                    </Image> */}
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
                {/* <Button>Edit Profile</Button> */}
            </CardContent>
        </Card>
    )
}

interface Team {
    name: string,
    creationDateTime: string,
    glicko: number,
    quote: string
}

export function TeamInfoCard({session}: UserInfoCardProps) {
    const { data: team, error } = useSWR('/api/v1/team/my-team', () => getTeam(session.access_token));

    if (error) return <div>Error loading team data</div>;
    if (!team) return <div>Loading...</div>;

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
                <p className="text-lg font-medium">{team.glicko?.toFixed(2) || "No Rating"}</p>
            </div>
            <div>
                <p className="text-sm text-muted-foreground">Quote</p>
                <p className="text-lg font-medium">{team.quote}</p>
            </div>
            <Button asChild>
                <Link href="/team">
                    View Team
                </Link>
            </Button>
        </CardContent>
    </Card>
    )
}

export function AchievementsCard({session}: UserInfoCardProps) {
    const { data: player, error } = useSWR('/api/v1/player/me', () => getPlayer(session.access_token));

    if (error) return <div>Error loading user data</div>;
    if (!player) return <div>Loading...</div>;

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