"use client";

import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Instagram, Youtube, Mail, Globe, ExternalLink } from "lucide-react";

export interface PreviewTheme {
    id: string;
    name: string;
    frame: string;
    card: string;
    text: string;
    subtext: string;
    linkBg: string;
    swatch: string;
}

export const previewThemes: PreviewTheme[] = [
    {
        id: "forest",
        name: "Forest",
        frame: "bg-gradient-to-br from-emerald-950 via-zinc-950 to-zinc-900",
        card: "bg-zinc-900/70 border-emerald-500/20",
        text: "text-zinc-50",
        subtext: "text-zinc-400",
        linkBg: "bg-zinc-800/70 border-emerald-500/20 hover:bg-zinc-800",
        swatch: "bg-gradient-to-br from-emerald-500 to-zinc-900",
    },
    {
        id: "sunset",
        name: "Sunset",
        frame: "bg-gradient-to-br from-orange-500 via-rose-500 to-purple-700",
        card: "bg-white/10 border-white/20",
        text: "text-white",
        subtext: "text-white/80",
        linkBg: "bg-white/15 border-white/25 hover:bg-white/25",
        swatch: "bg-gradient-to-br from-orange-500 via-rose-500 to-purple-700",
    },
    {
        id: "ocean",
        name: "Ocean",
        frame: "bg-gradient-to-br from-sky-600 via-blue-700 to-indigo-900",
        card: "bg-white/10 border-white/20",
        text: "text-white",
        subtext: "text-sky-100/80",
        linkBg: "bg-white/15 border-white/25 hover:bg-white/25",
        swatch: "bg-gradient-to-br from-sky-500 to-indigo-800",
    },
    {
        id: "minimal",
        name: "Minimal",
        frame: "bg-gray-50 dark:bg-zinc-900",
        card: "bg-white dark:bg-zinc-800 border-gray-200 dark:border-zinc-700",
        text: "text-gray-900 dark:text-zinc-50",
        subtext: "text-gray-500 dark:text-zinc-400",
        linkBg: "bg-gray-100 border-gray-200 hover:bg-gray-200 dark:bg-zinc-700 dark:border-zinc-600",
        swatch: "bg-gradient-to-br from-gray-100 to-gray-300",
    },
];

const getSocialIcon = (platform: string) => {
    switch (platform) {
        case "instagram":
            return <Instagram size={16} />;
        case "youtube":
            return <Youtube size={16} />;
        case "email":
            return <Mail size={16} />;
        default:
            return <Globe size={16} />;
    }
};

interface PreviewLink {
    id: string;
    title: string;
    url: string;
    clickCount?: number;
}

interface PreviewSocialLink {
    id: string;
    platform: string;
    url: string;
}

interface PhonePreviewProps {
    firstName?: string;
    lastName?: string;
    username: string;
    bio?: string;
    imageUrl?: string;
    links: PreviewLink[];
    socialLinks: PreviewSocialLink[];
    theme: PreviewTheme;
}

export const PhonePreview: React.FC<PhonePreviewProps> = ({
    firstName,
    lastName,
    username,
    bio,
    imageUrl,
    links,
    socialLinks,
    theme,
}) => {
    const initials = `${firstName?.[0] || ""}${lastName?.[0] || ""}`.toUpperCase() || "UN";

    return (
        <div className="sticky top-6 mx-auto w-full max-w-[300px]">
            {/* Phone frame */}
            <div className="relative rounded-[2.5rem] border-8 border-zinc-900 dark:border-zinc-800 bg-zinc-900 shadow-2xl">
                {/* Notch */}
                <div className="absolute left-1/2 top-0 z-10 h-5 w-28 -translate-x-1/2 rounded-b-2xl bg-zinc-900 dark:bg-zinc-800" />

                <div
                    className={`h-[560px] overflow-y-auto rounded-[2rem] px-4 pb-6 pt-8 transition-colors duration-300 ${theme.frame} scrollbar-thin`}
                >
                    <div className={`rounded-2xl border p-5 backdrop-blur-sm ${theme.card}`}>
                        <div className="flex flex-col items-center text-center">
                            <Avatar className="h-16 w-16 border-2 border-white/30 shadow-lg">
                                <AvatarImage src={imageUrl || "/placeholder.svg"} alt={username} />
                                <AvatarFallback className="bg-zinc-700 text-zinc-100 text-sm font-semibold">
                                    {initials}
                                </AvatarFallback>
                            </Avatar>

                            <h3 className={`mt-3 text-base font-bold ${theme.text}`}>
                                {firstName || "Your"} {lastName || "Name"}
                            </h3>
                            <p className={`text-xs font-medium ${theme.subtext}`}>
                                @{username || "username"}
                            </p>
                            {bio && (
                                <p className={`mt-2 text-xs leading-relaxed ${theme.subtext}`}>{bio}</p>
                            )}
                        </div>

                        <div className="mt-5 space-y-2">
                            {links.length === 0 && (
                                <p className={`text-center text-xs ${theme.subtext}`}>
                                    Your links will show up here.
                                </p>
                            )}
                            {links.map((link) => (
                                <div
                                    key={link.id}
                                    className={`flex items-center justify-between rounded-lg border px-3 py-2.5 text-xs font-medium transition-colors ${theme.linkBg} ${theme.text}`}
                                >
                                    <span className="truncate">{link.title || "Untitled link"}</span>
                                    <ExternalLink size={12} className="shrink-0 opacity-60" />
                                </div>
                            ))}
                        </div>

                        {socialLinks.length > 0 && (
                            <div className="mt-4 flex justify-center gap-2">
                                {socialLinks.map((s) => (
                                    <div
                                        key={s.id}
                                        className={`flex h-8 w-8 items-center justify-center rounded-lg border ${theme.linkBg} ${theme.text}`}
                                    >
                                        {getSocialIcon(s.platform)}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <p className="mt-3 text-center text-xs text-muted-foreground">Live preview</p>
        </div>
    );
};

export default PhonePreview;
