"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { SignOutButton } from "@clerk/nextjs";
import { createUserProfile } from "@/modules/profile/actions";
import { Loader2, LogOut } from "lucide-react";

const settingsSchema = z.object({
    firstName: z.string().min(1, "First name is required").max(50),
    lastName: z.string().max(50).optional(),
    bio: z.string().max(500, "Bio must be less than 500 characters").optional(),
});

type SettingsFormData = z.infer<typeof settingsSchema>;

interface SettingsFormProps {
    firstName: string;
    lastName: string;
    username: string;
    bio: string;
    email: string;
    imageUrl?: string;
}

export const SettingsForm: React.FC<SettingsFormProps> = ({
    firstName,
    lastName,
    username,
    bio,
    email,
    imageUrl,
}) => {
    const form = useForm<SettingsFormData>({
        resolver: zodResolver(settingsSchema),
        defaultValues: { firstName, lastName, bio },
    });

    const onSubmit = async (data: SettingsFormData) => {
        try {
            const result = await createUserProfile({
                firstName: data.firstName,
                lastName: data.lastName,
                bio: data.bio,
                username,
                imageUrl,
            });
            if (result?.sucess) {
                toast.success("Settings saved!");
            } else {
                toast.error("Failed to save settings.");
            }
        } catch (error) {
            console.error("Error saving settings:", error);
            toast.error("Failed to save settings.");
        }
    };

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Profile</CardTitle>
                    <CardDescription>This information appears on your public TreeBio page.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                        <div className="flex items-center gap-4">
                            <Avatar className="h-16 w-16 border">
                                <AvatarImage src={imageUrl || "/placeholder.svg"} alt={username} />
                                <AvatarFallback>{username.slice(0, 2).toUpperCase()}</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="text-sm font-medium">@{username}</p>
                                <p className="text-xs text-muted-foreground">
                                    Your profile photo is synced from your account.
                                </p>
                            </div>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="space-y-2">
                                <Label htmlFor="firstName">First name</Label>
                                <Input id="firstName" {...form.register("firstName")} />
                                {form.formState.errors.firstName && (
                                    <p className="text-sm text-red-500">{form.formState.errors.firstName.message}</p>
                                )}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="lastName">Last name</Label>
                                <Input id="lastName" {...form.register("lastName")} />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="username">Username</Label>
                            <div className="flex items-center gap-2">
                                <Input id="username" value={username} disabled readOnly className="font-medium" />
                                <Badge variant="secondary">Claimed</Badge>
                            </div>
                            <p className="text-xs text-muted-foreground">
                                Usernames can&apos;t be changed once claimed.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="bio">Bio</Label>
                            <Textarea id="bio" rows={3} {...form.register("bio")} />
                            {form.formState.errors.bio && (
                                <p className="text-sm text-red-500">{form.formState.errors.bio.message}</p>
                            )}
                        </div>

                        <Button type="submit" disabled={form.formState.isSubmitting} className="gap-2">
                            {form.formState.isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
                            Save changes
                        </Button>
                    </form>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Account</CardTitle>
                    <CardDescription>Manage your login and session.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium">Email</p>
                            <p className="text-sm text-muted-foreground">{email || "Not available"}</p>
                        </div>
                    </div>
                    <SignOutButton>
                        <Button variant="outline" className="gap-2">
                            <LogOut size={16} />
                            Sign out
                        </Button>
                    </SignOutButton>
                </CardContent>
            </Card>

            <Card className="border-red-200 dark:border-red-900/50">
                <CardHeader>
                    <CardTitle className="text-red-600 dark:text-red-400">Danger zone</CardTitle>
                    <CardDescription>Permanently delete your account and all your data.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button variant="destructive" disabled title="Account deletion is coming soon">
                        Delete account (coming soon)
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
};

export default SettingsForm;
