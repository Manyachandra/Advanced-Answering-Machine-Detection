import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { DialInterface } from "@/components/dial-interface";
import { CallHistory } from "@/components/call-history";
import { Sidebar } from "@/components/sidebar";
import { TopBar } from "@/components/topbar";

export default async function DashboardPage() {
  const headersList = await headers();
  const session = await auth.api.getSession({
    headers: headersList,
  });

  if (!session?.user) {
    return <div>Unauthorized</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <Sidebar />
      
      <div className="lg:pl-64">
        <TopBar user={session.user} />
        
        <main className="py-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Welcome Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                Welcome back, {session.user.name || session.user.email?.split("@")[0]}!
              </h1>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                Manage your calls and monitor AMD detection results
              </p>
            </div>

            <div className="space-y-6">
              <div id="dial">
                <DialInterface />
              </div>
              <div id="history">
                <CallHistory />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

