'use client'

import React, { useState } from 'react'
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getPlayer, getTeam } from '@/api/get';
import useSWR, { mutate } from 'swr'
import Link from 'next/link';
import {
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    Dialog,
    DialogTrigger
  } from "@/components/ui/dialog"
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { postSetPlayerName } from '@/api/post';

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
                <EditProfile jwt={session.access_token} currentName={player.name}/>
            </CardContent>
        </Card>
    )
}

interface EditProfileProps {
    jwt: any
    currentName: string;
}

export function EditProfile({jwt, currentName}: EditProfileProps) {
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [name, setName] = useState<string>(currentName);
    const [isSaving, setIsSaving] = useState(false);

    const handleCancel = () => {
        setName(currentName);
        setError(null); 
        setIsDialogOpen(false);
    };

    const handleSave = async () => {
        if (!name) return;

        setIsSaving(true);
        setError(null);

        try {
            const result = await postSetPlayerName(jwt, name);
            if (result.setName == "Succesfully updated!") {
                setIsDialogOpen(false);
            } else {
                setError(result.setName)
            }
        } catch (error) {
            setError("Failed to update. Please try again.");
        } finally {
            setIsSaving(false);
            mutate('/api/v1/player/me');
        }
    }

    return (
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
                <Button onClick={() => {
                    setError(null);
                    setName(currentName);
                    setIsDialogOpen(true);
                }}>
                Edit Profile
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Edit your profile</DialogTitle>
                    <DialogDescription>
                        Make changes to fields. Click save when done.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid w-full items-center gap-1.5">
                    <Label htmlFor="name">
                        Name
                    </Label>
                    <Input
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your name"
                    />
                    {error && <p className="text-sm text-red-600">{error}</p>}
                </div>
                <DialogFooter>
                <div className="flex flex-row gap-4 justify-end">
                    <Button variant={"outline"} onClick={handleCancel}>
                        Cancel
                    </Button>
                    <Button onClick={handleSave} disabled={isSaving || !name.trim()}>
                        {isSaving ? "Saving..." : "Save"}
                    </Button>
                </div>
                </DialogFooter>
            </DialogContent>
        </Dialog>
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
    
    if (error) return <div>Error fetching data</div>;
    if (!team) return <div>Loading...</div>;
    
    let teamName = team.name;
    let creationDate = new Date(team.creationDateTime).toLocaleDateString();
    let glicko = team.glicko?.toFixed(2) || "No Rating";
    let quote = team.quote;
    if (team.error) {
        teamName = "No Team";
        creationDate = "No Team";
        glicko = "No Team";
        quote = "No Team";
    }
        

    return (
        <Card>
        <CardHeader>
            <CardTitle>Team Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
            <div>
                <p className="text-sm text-muted-foreground">Team Name</p>
                <p className="text-lg font-medium">{teamName}</p>
            </div>
            <div>
                <p className="text-sm text-muted-foreground">Creation Date</p>
                <p className="text-lg font-medium">{creationDate}</p>
            </div>
            <div>
                <p className="text-sm text-muted-foreground">Glicko</p>
                <p className="text-lg font-medium">{glicko}</p>
            </div>
            <div>
                <p className="text-sm text-muted-foreground">Quote</p>
                <p className="text-lg font-medium">{quote}</p>
            </div>
            <Button asChild>
                { !team.error &&
                <Link href="/team">
                    View Team
                </Link>}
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