import { Header } from "@/components/dashboard/Header";
import { UserProfileCard } from "@/components/dashboard/UserProfileCard";
import { TrustedContactsCard } from "@/components/dashboard/TrustedContactsCard";
import { EmergencyCard } from "@/components/dashboard/EmergencyCard";
import { SafetyToolsCard } from "@/components/dashboard/SafetyToolsCard";
import { QuickExitButton } from "@/components/dashboard/QuickExitButton";

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-secondary/50">
      <Header />
      <main className="flex flex-1 flex-col gap-6 p-4 md:p-6 lg:p-8">
        <div className="mx-auto grid w-full max-w-6xl items-start gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="grid gap-6 lg:col-span-2">
            <EmergencyCard />
            <SafetyToolsCard />
          </div>
          <div className="grid gap-6">
            <UserProfileCard />
            <TrustedContactsCard />
          </div>
        </div>
      </main>
      <QuickExitButton />
    </div>
  );
}
