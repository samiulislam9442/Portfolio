import SettingsClient from "@/components/dashboard/pages/settings/settings-client";
import { requireAdmin } from "@/lib/auth/require-admin";

export const metadata = {
    title: "Account Settings | Samiul",
    description: "Manage your administrator account and security.",
};

export default async function SettingsPage() {
    await requireAdmin();

    return <SettingsClient />;
}
