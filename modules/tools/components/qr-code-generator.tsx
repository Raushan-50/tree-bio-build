"use client";

import React, { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Download, Loader2, Link2 } from "lucide-react";

interface QrCodeGeneratorProps {
    profileUrl: string;
}

export const QrCodeGenerator: React.FC<QrCodeGeneratorProps> = ({ profileUrl }) => {
    const [url, setUrl] = useState(profileUrl);
    const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
    const [isGenerating, setIsGenerating] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const generate = async (value: string) => {
        if (!value.trim()) {
            setQrDataUrl(null);
            return;
        }
        try {
            new URL(value);
        } catch {
            setError("Enter a valid URL (including https://)");
            setQrDataUrl(null);
            return;
        }

        setError(null);
        setIsGenerating(true);
        try {
            const dataUrl = await QRCode.toDataURL(value, {
                width: 320,
                margin: 1,
                color: { dark: "#18181b", light: "#ffffff" },
            });
            setQrDataUrl(dataUrl);
        } catch (err) {
            console.error("Failed to generate QR code:", err);
            setError("Something went wrong generating the QR code.");
        } finally {
            setIsGenerating(false);
        }
    };

    // Generate one automatically for the user's own profile link on load.
    useEffect(() => {
        if (profileUrl) generate(profileUrl);
    }, [profileUrl]);

    return (
        <div className="grid gap-6 md:grid-cols-2 items-start">
            <Card>
                <CardHeader>
                    <CardTitle>Generate a QR code</CardTitle>
                    <CardDescription>
                        Defaults to your TreeBio page — or paste any URL you want a QR code for.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="qr-url">URL</Label>
                        <div className="flex gap-2">
                            <Input
                                id="qr-url"
                                value={url}
                                onChange={(e) => setUrl(e.target.value)}
                                placeholder="https://..."
                            />
                            <Button
                                onClick={() => generate(url)}
                                disabled={isGenerating}
                                className="gap-2 shrink-0"
                            >
                                {isGenerating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Link2 size={16} />}
                                Generate
                            </Button>
                        </div>
                        {error && <p className="text-sm text-red-500">{error}</p>}
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Preview</CardTitle>
                    <CardDescription>Scan to test, or download as a PNG.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col items-center gap-4">
                    {qrDataUrl ? (
                        <img
                            src={qrDataUrl}
                            alt="Generated QR code"
                            className="h-56 w-56 rounded-lg border bg-white p-2"
                        />
                    ) : (
                        <div className="h-56 w-56 rounded-lg border bg-muted flex items-center justify-center text-sm text-muted-foreground">
                            {isGenerating ? <Loader2 className="h-6 w-6 animate-spin" /> : "No QR code yet"}
                        </div>
                    )}
                    <Button variant="outline" className="gap-2" disabled={!qrDataUrl} asChild>
                        <a href={qrDataUrl || undefined} download="treebio-qr-code.png">
                            <Download size={16} />
                            Download PNG
                        </a>
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
};

export default QrCodeGenerator;
