"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

export default function SettingsPage() {
    return (
        <main className="min-h-screen py-8 px-4">
            {/* Center content with max width */}
            <div className="mx-auto max-w-3xl">
                <h1 className="text-4xl font-semibold mb-8">Settings</h1>
                
                {/* Account Settings */}
                <Card className="mb-6 bg-background/50">
                    <CardHeader>
                        <CardTitle>Account Settings</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="flex justify-between items-center">
                            <div className="space-y-1">
                                <h3 className="font-medium">Email Notifications</h3>
                                <p className="text-sm text-muted-foreground">
                                    Receive email updates about your activity
                                </p>
                            </div>
                            <Switch />
                        </div>
                        <div className="flex justify-between items-center">
                            <div className="space-y-1">
                                <h3 className="font-medium">Public Profile</h3>
                                <p className="text-sm text-muted-foreground">
                                    Make your profile visible to other users
                                </p>
                            </div>
                            <Switch />
                        </div>
                    </CardContent>
                </Card>

                {/* Privacy Settings */}
                <Card className="mb-6 bg-background/50">
                    <CardHeader>
                        <CardTitle>Privacy</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="flex justify-between items-center">
                            <div className="space-y-1">
                                <h3 className="font-medium">Show Online Status</h3>
                                <p className="text-sm text-muted-foreground">
                                    Let others see when you're active
                                </p>
                            </div>
                            <Switch />
                        </div>
                        <div className="flex justify-between items-center">
                            <div className="space-y-1">
                                <h3 className="font-medium">Share Activity History</h3>
                                <p className="text-sm text-muted-foreground">
                                    Display your coding activity on your profile
                                </p>
                            </div>
                            <Switch />
                        </div>
                    </CardContent>
                </Card>

                {/* Danger Zone */}
                <Card className="border-destructive bg-background/50">
                    <CardHeader>
                        <CardTitle className="text-destructive">Danger Zone</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex justify-between items-center">
                            <div className="space-y-1">
                                <h3 className="font-medium">Delete Account</h3>
                                <p className="text-sm text-muted-foreground">
                                    Permanently delete your account and all data
                                </p>
                            </div>
                            <Button variant="destructive">
                                Delete Account
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </main>
    );
}