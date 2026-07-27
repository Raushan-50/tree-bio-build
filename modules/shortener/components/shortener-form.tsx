"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Copy, CopyCheck, ExternalLink, Link2, Loader2, MousePointer, Trash2 } from "lucide-react";

interface ShortLinkItem {
    id: string;
    code: string;
    targetUrl: string;
    clicks: number;
    createdAt: Date | string;
}

interface ShortenerFormProps {
    initialShortLinks: ShortLinkItem[];
    origin: string;
    createShortLink: (targetUrl: string, customCode?: string) => Promise<{ success: boolean; error?: string; data?: ShortLinkItem }>;
    deleteShortLink: (id: string) => Promise<{ success: boolean; error?: string }>;
}

export const ShortenerForm: React.FC<ShortenerFormProps> = ({
    initialShortLinks,
    origin,
    createShortLink,
    deleteShortLink,
}) => {
    const [shortLinks, setShortLinks] = useState<ShortLinkItem[]>(initialShortLinks);
    const [targetUrl, setTargetUrl] = useState("");
    const [customCode, setCustomCode] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [copiedId, setCopiedId] = useState<string | null>(null);

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!targetUrl.trim()) return;

        setIsSubmitting(true);
        try {
            const result = await createShortLink(targetUrl.trim(), customCode.trim() || undefined);
            if (result.success && result.data) {
                const newShortLink = result.data;
                setShortLinks((prev) => [newShortLink, ...prev]);
                setTargetUrl("");
                setCustomCode("");
                toast.success("Short link created!");
            } else {
                toast.error(result.error || "Failed to create short link.");
            }
        } catch (error) {
            console.error(error);
            toast.error("Failed to create short link.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDelete = async (id: string) => {
        const previous = shortLinks;
        setShortLinks((prev) => prev.filter((s) => s.id !== id));
        const result = await deleteShortLink(id);
        if (!result.success) {
            setShortLinks(previous);
            toast.error(result.error || "Failed to delete short link.");
        } else {
            toast.success("Short link deleted.");
        }
    };

    const handleCopy = async (id: string, code: string) => {
        await navigator.clipboard.writeText(`${origin}/s/${code}`);
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2000);
    };

    return (
        <div className="space-y-6">
            <Card className="border-2 border-dashed border-gray-200 dark:border-zinc-800">
                <CardHeader>
                    <CardTitle>Create a short link</CardTitle>
                    <CardDescription>
                        Turn any long URL into a short, shareable {origin.replace(/^https?:\/\//, "")}/s/xxxxxx link.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleCreate} className="grid gap-4 sm:grid-cols-[2fr_1fr_auto] items-end">
                        <div className="space-y-2">
                            <Label htmlFor="target-url">Destination URL</Label>
                            <Input
                                id="target-url"
                                placeholder="https://example.com/very/long/link"
                                value={targetUrl}
                                onChange={(e) => setTargetUrl(e.target.value)}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="custom-code">Custom code (optional)</Label>
                            <Input
                                id="custom-code"
                                placeholder="my-link"
                                value={customCode}
                                onChange={(e) => setCustomCode(e.target.value)}
                            />
                        </div>
                        <Button type="submit" disabled={isSubmitting} className="gap-2">
                            {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Link2 size={16} />}
                            Shorten
                        </Button>
                    </form>
                </CardContent>
            </Card>

            <div className="space-y-3">
                {shortLinks.length === 0 ? (
                    <Card className="bg-zinc-50 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800">
                        <CardContent className="py-10 text-center text-zinc-500 dark:text-zinc-400">
                            No short links yet. Create your first one above.
                        </CardContent>
                    </Card>
                ) : (
                    shortLinks.map((link) => (
                        <Card key={link.id} className="hover:shadow-md transition-shadow">
                            <CardContent className="flex items-center gap-3 py-4">
                                <div className="flex-1 min-w-0">
                                    <p className="font-mono text-sm font-medium text-emerald-600 dark:text-emerald-400 truncate">
                                        {origin.replace(/^https?:\/\//, "")}/s/{link.code}
                                    </p>
                                    <p className="text-xs text-muted-foreground truncate">{link.targetUrl}</p>
                                </div>
                                <div className="flex items-center gap-1 text-xs text-muted-foreground shrink-0">
                                    <MousePointer size={12} />
                                    <span>{link.clicks} clicks</span>
                                </div>
                                <div className="flex items-center gap-1 shrink-0">
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        className="h-8 w-8 p-0"
                                        onClick={() => handleCopy(link.id, link.code)}
                                        aria-label="Copy short link"
                                    >
                                        {copiedId === link.id ? (
                                            <CopyCheck size={14} className="text-emerald-500" />
                                        ) : (
                                            <Copy size={14} />
                                        )}
                                    </Button>
                                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0" asChild>
                                        <a href={link.targetUrl} target="_blank" rel="noopener noreferrer">
                                            <ExternalLink size={14} />
                                        </a>
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        className="h-8 w-8 p-0 text-red-500 hover:text-red-600"
                                        onClick={() => handleDelete(link.id)}
                                    >
                                        <Trash2 size={14} />
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))
                )}
            </div>
        </div>
    );
};

export default ShortenerForm;
