'use client'

import React, { useState, useEffect } from 'react'
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getPlayer } from '@/api/get';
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
import { toast } from 'sonner';
import { PlayerDTO } from '@/api/dto/common';
import { getCurrentTeam } from '@/api/bytefight';

interface UserInfoCardProps {
    session: any
}

export function UserInfoCard({ player }: { player: PlayerDTO }) {
    const [displayName, setDisplayName] = useState<string>(player.name);

    useEffect(() => {
        setDisplayName(player.name);
    }, [player.name]);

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
                    <p className="text-lg font-medium">{displayName}</p>
                </div>
                <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="text-lg font-medium">{player.email}</p>
                </div>
                <div>
                    <p className="text-sm text-muted-foreground">Member Since</p>
                    <p className="text-lg font-medium">{new Date(player.creationDateTime).toLocaleDateString()}</p>
                </div>
                <EditProfile currentName={displayName} onNameUpdate={setDisplayName}/>
            </CardContent>
        </Card>
    )
}

interface EditProfileProps {
    currentName: string;
    onNameUpdate?: (newName: string) => void;
}

export function EditProfile({ currentName, onNameUpdate }: EditProfileProps) {
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [name, setName] = useState<string>(currentName);
    const [isSaving, setIsSaving] = useState(false);

    const handleCancel = () => {
        setName(currentName);
        setIsDialogOpen(false);
    };

    const handleSave = async () => {
        if (!name) return;

        setIsSaving(true);

        const result = await postSetPlayerName(name);
        setIsDialogOpen(false);
        setIsSaving(false);
        if (!result?.success) {
            toast.error("Failed to set name", { description: result?.error });
            return { success: false };
        }

        toast.success('Name updated successfully');
        setIsDialogOpen(false);
        setIsSaving(false);
        if (onNameUpdate) {
            onNameUpdate(name);
        }
        mutate('/api/v1/player/me');
        return { success: true, data: result?.data };
    }

    return (
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
                <Button onClick={() => {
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

export function TeamInfoCard({ session }: UserInfoCardProps) {
    const { data: team, error, isLoading } = useSWR('/api/v1/team/my-team', getCurrentTeam);

    if (isLoading) return <div>Loading...</div>;

    if (!team) {
        return <Card>
            <CardContent className="flex items-center justify-center h-full">
                No team!
            </CardContent>
        </Card>
    }

    let teamName = team.name;
    let creationDate = new Date(team.creationDateTime).toLocaleDateString();
    let glicko = team.glicko?.toFixed(2) || "No Rating";
    let quote = team.quote;

    if (error) {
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
                    {team &&
                        <Link href="/team">
                            View Team
                        </Link>}
                </Button>
            </CardContent>
        </Card>
    )
}

export function AchievementsCard({ session }: UserInfoCardProps) {
    const { data: player, error } = useSWR('/api/v1/player/me', () => getPlayer());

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