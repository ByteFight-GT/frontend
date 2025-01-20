'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { User } from '@/interfaces/interfaces';
import Image from 'next/image';

export default function ProfilePage() {
    // This would typically come from our endpoint later
    const [profile] = useState<User>({
        name: "Retarded Joe",
        email: "ilovetrump@sixtynine.com",
        joinDate: "January 2025",
        team: 'bestbadteam',
        has_team: true,
        wins: 15,
        badges: ["Third Year", "CS", "Python"],
    });

    return (
        <div className="min-h-screen p-8">
            <h1 className="text-3xl font-bold mb-6">Profile</h1>
            
            <div className="grid gap-6 md:grid-cols-2">
                {/* User Info Card */}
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
                            <p className="text-lg font-medium">{profile.name}</p>
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">Email</p>
                            <p className="text-lg font-medium">{profile.email}</p>
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">Member Since</p>
                            <p className="text-lg font-medium">{profile.joinDate}</p>
                        </div>
                        <Button>Edit Profile</Button>
                    </CardContent>
                </Card>

                {/* Team Card */}
                <Card>
                    <CardHeader>
                        <CardTitle>Team Information</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <p className="text-sm text-muted-foreground">Team Name</p>
                            <p className="text-lg font-medium">{profile.team}</p>
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">Has a team</p>
                            <p className="text-lg font-medium">{profile.has_team ? 'True' : 'False'}</p>
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">Matches Won</p>
                            <p className="text-lg font-medium">{profile.wins}</p>
                        </div>
                        <Button onClick={() => window.location.href = '/team'}>Edit Team</Button>
                    </CardContent>
                </Card>

                {/* Achievements Card */}
                <Card className="md:col-span-2">
                    <CardHeader>
                        <CardTitle>Tags</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-wrap gap-2">
                            {profile.badges.map((badge) => (
                                <Badge key={badge} variant="secondary">
                                    {badge}
                                </Badge>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}