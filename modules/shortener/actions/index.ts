"use server";

import { db } from "@/lib/db";
import { currentUser } from "@clerk/nextjs/server";
import { randomBytes } from "crypto";

const CODE_ALPHABET = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no 0/O/1/l/I

function generateCode(length = 6) {
    const bytes = randomBytes(length);
    let code = "";
    for (let i = 0; i < length; i++) {
        code += CODE_ALPHABET[bytes[i] % CODE_ALPHABET.length];
    }
    return code;
}

export const createShortLink = async (targetUrl: string, customCode?: string) => {
    const user = await currentUser();
    if (!user) return { success: false, error: "No authenticated user found" };

    try {
        new URL(targetUrl);
    } catch {
        return { success: false, error: "Please enter a valid URL" };
    }

    const dbUser = await db.user.findUnique({ where: { clerkId: user.id }, select: { id: true } });
    if (!dbUser) return { success: false, error: "User not found" };

    if (customCode) {
        const cleaned = customCode.trim().replace(/[^a-zA-Z0-9_-]/g, "");
        if (!cleaned) return { success: false, error: "Custom code can only contain letters, numbers, - and _" };

        const existing = await db.shortLink.findUnique({ where: { code: cleaned } });
        if (existing) return { success: false, error: "That short code is already taken" };

        const shortLink = await db.shortLink.create({
            data: { code: cleaned, targetUrl, userId: dbUser.id },
        });
        return { success: true, message: "Short link created", data: shortLink };
    }

    // Auto-generate a unique code, retrying on the rare collision.
    for (let attempt = 0; attempt < 5; attempt++) {
        const code = generateCode(6);
        const existing = await db.shortLink.findUnique({ where: { code } });
        if (!existing) {
            const shortLink = await db.shortLink.create({
                data: { code, targetUrl, userId: dbUser.id },
            });
            return { success: true, message: "Short link created", data: shortLink };
        }
    }

    return { success: false, error: "Could not generate a unique code, please try again." };
};

export const getUserShortLinks = async () => {
    const user = await currentUser();
    if (!user) return { success: false, error: "No authenticated user found", data: [] };

    const shortLinks = await db.shortLink.findMany({
        where: { user: { clerkId: user.id } },
        orderBy: { createdAt: "desc" },
    });

    return { success: true, data: shortLinks };
};

export const deleteShortLink = async (shortLinkId: string) => {
    const user = await currentUser();
    if (!user) return { success: false, error: "No authenticated user found" };

    try {
        await db.shortLink.delete({
            where: { id: shortLinkId, user: { clerkId: user.id } },
        });
        return { success: true, message: "Short link deleted" };
    } catch (error) {
        console.error("Error deleting short link:", error);
        return { success: false, error: "Failed to delete short link." };
    }
};
