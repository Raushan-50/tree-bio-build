import { currentUser } from "@clerk/nextjs/server";
import { getCurrentUsername } from "@/modules/profile/actions";
import { SettingsForm } from "@/modules/profile/components/settings-form";

const SettingsPage = async () => {
    const [profile, user] = await Promise.all([getCurrentUsername(), currentUser()]);

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 p-6">
            <div className="max-w-2xl mx-auto space-y-6">
                <div>
                    <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 mb-2">Settings</h1>
                    <p className="text-zinc-600 dark:text-zinc-400">Manage your profile and account.</p>
                </div>

                <SettingsForm
                    firstName={profile?.firstName || user?.firstName || ""}
                    lastName={profile?.lastName || user?.lastName || ""}
                    username={profile?.username || ""}
                    bio={profile?.bio || ""}
                    email={user?.emailAddresses?.[0]?.emailAddress || ""}
                    imageUrl={user?.imageUrl}
                />
            </div>
        </div>
    );
};

export default SettingsPage;
