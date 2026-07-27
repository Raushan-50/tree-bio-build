"use client";

import React, { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import { Brush, Share, Copy, CopyCheck, Download, ExternalLink, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { previewThemes, type PreviewTheme } from "./phone-preview";

interface TreeToolbarProps {
    username: string;
    theme: PreviewTheme;
    onThemeChange: (theme: PreviewTheme) => void;
}

export const TreeToolbar: React.FC<TreeToolbarProps> = ({ username, theme, onThemeChange }) => {
    const [isShareOpen, setIsShareOpen] = useState(false);
    const [isCopied, setIsCopied] = useState(false);
    const [origin, setOrigin] = useState("");
    const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);

    useEffect(() => {
        if (typeof window !== "undefined") {
            setOrigin(window.location.origin);
        }
    }, []);

    const profileUrl = origin && username ? `${origin}/${username}` : "";

    useEffect(() => {
        if (!isShareOpen || !profileUrl) return;

        let cancelled = false;
        QRCode.toDataURL(profileUrl, {
            width: 240,
            margin: 1,
            color: { dark: "#18181b", light: "#ffffff" },
        })
            .then((url) => {
                if (!cancelled) setQrDataUrl(url);
            })
            .catch((error) => {
                console.error("Failed to generate QR code:", error);
            });

        return () => {
            cancelled = true;
        };
    }, [isShareOpen, profileUrl]);

    const handleCopy = async () => {
        if (!profileUrl) return;
        await navigator.clipboard.writeText(profileUrl);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
    };

    return (
        <div className="flex flex-row items-center justify-between w-full">
            <div className="flex flex-row justify-center items-center gap-3">
                <Popover>
                    <PopoverTrigger asChild>
                        <Button variant="outline" size="default" className="gap-2 bg-transparent">
                            <Brush size={16} />
                            Design
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-64" align="start">
                        <p className="text-sm font-medium mb-3">Preview theme</p>
                        <div className="grid grid-cols-2 gap-2">
                            {previewThemes.map((t) => (
                                <button
                                    key={t.id}
                                    type="button"
                                    onClick={() => onThemeChange(t)}
                                    className={cn(
                                        "relative h-16 rounded-lg border-2 transition-all",
                                        t.swatch,
                                        theme.id === t.id ? "border-emerald-500" : "border-transparent hover:border-zinc-300"
                                    )}
                                >
                                    {theme.id === t.id && (
                                        <span className="absolute top-1 right-1 rounded-full bg-white/90 p-0.5">
                                            <Check size={12} className="text-emerald-600" />
                                        </span>
                                    )}
                                    <span className="absolute bottom-1 left-1 rounded bg-black/40 px-1.5 py-0.5 text-[10px] font-medium text-white">
                                        {t.name}
                                    </span>
                                </button>
                            ))}
                        </div>
                        <p className="mt-3 text-xs text-muted-foreground">
                            Updates your live preview instantly. Full profile theming is coming soon.
                        </p>
                    </PopoverContent>
                </Popover>

                <Button
                    variant="default"
                    size="default"
                    className="gap-2 ml-2"
                    onClick={() => setIsShareOpen(true)}
                >
                    <Share size={16} />
                    Share
                </Button>
            </div>

            <Dialog open={isShareOpen} onOpenChange={setIsShareOpen}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle>Share your TreeBio</DialogTitle>
                        <DialogDescription>
                            Anyone with this link (or the QR code below) can view your public page.
                        </DialogDescription>
                    </DialogHeader>

                    <div className="flex items-center gap-2">
                        <Input value={profileUrl} readOnly className="font-mono text-sm" />
                        <Button size="icon" variant="outline" onClick={handleCopy} aria-label="Copy link">
                            {isCopied ? <CopyCheck className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
                        </Button>
                    </div>

                    <div className="flex flex-col items-center gap-3 py-2">
                        {qrDataUrl ? (
                            <img
                                src={qrDataUrl}
                                alt="QR code linking to your TreeBio profile"
                                className="h-48 w-48 rounded-lg border"
                            />
                        ) : (
                            <div className="h-48 w-48 rounded-lg border bg-muted animate-pulse" />
                        )}
                        <div className="flex gap-2">
                            <Button
                                variant="outline"
                                size="sm"
                                className="gap-2"
                                disabled={!qrDataUrl}
                                asChild
                            >
                                <a href={qrDataUrl || undefined} download={`${username || "treebio"}-qr.png`}>
                                    <Download size={14} />
                                    Download QR
                                </a>
                            </Button>
                            <Button variant="outline" size="sm" className="gap-2" asChild disabled={!profileUrl}>
                                <a href={profileUrl || undefined} target="_blank" rel="noopener noreferrer">
                                    <ExternalLink size={14} />
                                    Open page
                                </a>
                            </Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default TreeToolbar;
