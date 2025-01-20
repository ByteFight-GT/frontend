'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface UserProfile {
    username: string;
    email: string;
    joinDate: string;
    rank: number;
    score: number;
    gamesPlayed: number;
    wins: number;
    badges: string[];
}

export default function ProfilePage() {
    // This would typically come from your API/backend
    const [profile] = useState<UserProfile>({
        username: "ByteMaster",
        email: "user@example.com",
        joinDate: "January 2024",
        rank: 42,
        score: 1250,
        gamesPlayed: 25,
        wins: 15,
        badges: ["Early Adopter", "Problem Solver", "Win Streak"],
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
                            <p className="text-sm text-muted-foreground">Username</p>
                            <p className="text-lg font-medium">{profile.username}</p>
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">Email</p>
                            <p className="text-lg font-medium">{profile.email}</p>
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">Member Since</p>
                            <p className="text-lg font-medium">{profile.joinDate}</p>
                        </div>
                        <Button variant="outline">Edit Profile</Button>
                    </CardContent>
                </Card>

                {/* Stats Card */}
                <Card>
                    <CardHeader>
                        <CardTitle>Statistics</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <p className="text-sm text-muted-foreground">Rank</p>
                                <p className="text-lg font-medium">#{profile.rank}</p>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">Score</p>
                                <p className="text-lg font-medium">{profile.score}</p>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">Games Played</p>
                                <p className="text-lg font-medium">{profile.gamesPlayed}</p>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">Wins</p>
                                <p className="text-lg font-medium">{profile.wins}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Achievements Card */}
                <Card className="md:col-span-2">
                    <CardHeader>
                        <CardTitle>Achievements</CardTitle>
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