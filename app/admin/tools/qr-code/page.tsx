import { headers } from "next/headers";
import { getCurrentUsername } from "@/modules/profile/actions";
import { QrCodeGenerator } from "@/modules/tools/components/qr-code-generator";

const QrCodePage = async () => {
    const profile = await getCurrentUsername();
    const headerList = await headers();
    const host = headerList.get("host") || "localhost:3000";
    const protocol = process.env.NODE_ENV === "production" ? "https" : "http";
    const profileUrl = profile?.username ? `${protocol}://${host}/${profile.username}` : "";

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 p-6">
            <div className="max-w-4xl mx-auto space-y-6">
                <div>
                    <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 mb-2">QR Code Generator</h1>
                    <p className="text-zinc-600 dark:text-zinc-400">
                        Create a scannable QR code for your TreeBio page or any link.
                    </p>
                </div>

                <QrCodeGenerator profileUrl={profileUrl} />
            </div>
        </div>
    );
};

export default QrCodePage;
