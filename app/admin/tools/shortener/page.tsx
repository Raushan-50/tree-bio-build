import { headers } from "next/headers";
import { createShortLink, deleteShortLink, getUserShortLinks } from "@/modules/shortener/actions";
import { ShortenerForm } from "@/modules/shortener/components/shortener-form";

const ShortenerPage = async () => {
    const { data } = await getUserShortLinks();
    const headerList = await headers();
    const host = headerList.get("host") || "localhost:3000";
    const protocol = process.env.NODE_ENV === "production" ? "https" : "http";
    const origin = `${protocol}://${host}`;

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 p-6">
            <div className="max-w-4xl mx-auto space-y-6">
                <div>
                    <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 mb-2">Link Shortener</h1>
                    <p className="text-zinc-600 dark:text-zinc-400">
                        Create short, trackable links you can drop anywhere.
                    </p>
                </div>

                <ShortenerForm
                    initialShortLinks={data || []}
                    origin={origin}
                    createShortLink={createShortLink}
                    deleteShortLink={deleteShortLink}
                />
            </div>
        </div>
    );
};

export default ShortenerPage;
