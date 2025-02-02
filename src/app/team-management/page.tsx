'use client';


import { Button } from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { createClient } from '@/utils/server';
import { redirect } from 'next/navigation';



export default async function TeamManagementPage() {


    const supabase = await createClient();
    
        const {
        data: { session },
        } = await supabase.auth.getSession();
    
        if (!session) {
            return redirect('/login');
        }

    const COLORS = ['#22c55e', '#ef4444'];

    return (
        <div className="min-h-screen p-8">
            <h1 className="text-3xl font-bold mb-6">Team Mangement</h1>

            <div className="flex flex-col ">
                {/* Team Info Card */}
                <Card className='w-1/2 '>
                    <CardHeader>
                        
                        <CardTitle>Create Team <span className="text-red"></span></CardTitle>
                    </CardHeader>
                    <CardContent>
                    <p>Team Name<span className="text-red-400">*</span></p>
                    <Input placeholder="Enter Team Name" />
            
                    <Button className="mt-5">Create Team</Button>
                    </CardContent>
                </Card>

                {/* Stats Card */}
                <Card className='w-1/2 mt-8'>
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

                {/* Team Members Card */}
               
            </div>
        </div>
    );
}