"use client";

import {useState} from "react";
import {Smartphone, LogOut, ArrowRight, Wrench} from "lucide-react";
import {useRouter} from "next/navigation";
import Link from "next/link";

export default function DashboardPage() {
    const [platform, setPlatform] = useState<"ios" | "android">("ios");
    const router = useRouter();

    const handleSignOut = async () => {
        await fetch("/api/auth/logout", {method: "POST"});
        router.push("/");
    };

    return (
        <div className="min-h-screen bg-shrwd-bg text-shrwd-text flex flex-col items-center">

            <header
                className="sticky top-0 z-50 w-full bg-shrwd-bg/80 backdrop-blur-md border-b border-shrwd-border/50 flex justify-center">
                <div className="w-full max-w-4xl px-6 py-4 sm:py-5 flex justify-between items-center">
                    <h2 className="text-2xl tracking-tighter text-shrwd-text font-logo lowercase flex items-baseline select-none">
                        shrwd<span className="text-[#50C878] ml-[1px] text-3xl leading-none">.</span>
                    </h2>
                    <button onClick={handleSignOut}
                            className="text-shrwd-subtext hover:text-white transition-colors flex items-center gap-2 text-sm font-medium">
                        <LogOut className="w-4 h-4"/>
                        <span className="hidden sm:inline">Sign Out</span>
                    </button>
                </div>
            </header>

            <main
                className="w-full max-w-2xl px-6 pb-24 flex flex-col items-center mt-6 sm:mt-12 opacity-0 animate-fade-in-up"
                style={{animationDelay: '100ms'}}>

                <div className="text-center mb-10 flex flex-col items-center">
                    <div
                        className="inline-block bg-shrwd-border text-shrwd-text px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase mb-3 shadow-sm">
                        No build available
                    </div>

                    <Link href="/releases"
                          className="text-xs font-semibold text-shrwd-subtext hover:text-white transition-colors flex items-center gap-1 mb-8">
                        View Release History <ArrowRight className="w-3 h-3"/>
                    </Link>

                    <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-4 text-shrwd-text">
                        Install the App
                    </h1>
                    <p className="text-shrwd-subtext text-sm sm:text-base leading-relaxed max-w-md mx-auto">
                        There is nothing to download right now. Select your operating system to see why.
                    </p>
                </div>

                {/* Platform Toggle */}
                <div className="bg-shrwd-card p-1 rounded-xl border border-shrwd-border flex w-full max-w-sm mb-8">
                    <button onClick={() => setPlatform("ios")}
                            className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all flex justify-center items-center gap-2 ${platform === "ios" ? "bg-shrwd-border text-white shadow-sm" : "text-shrwd-subtext hover:text-white"}`}>
                        <Smartphone className="w-4 h-4"/>
                        iOS (Apple)
                    </button>
                    <button onClick={() => setPlatform("android")}
                            className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all flex justify-center items-center gap-2 ${platform === "android" ? "bg-shrwd-border text-white shadow-sm" : "text-shrwd-subtext hover:text-white"}`}>
                        <Smartphone className="w-4 h-4"/>
                        Android
                    </button>
                </div>

                {/* Instructions */}
                <div className="w-full bg-shrwd-card border border-shrwd-border rounded-2xl p-6 sm:p-8 shadow-xl">

                    {/* iOS INSTRUCTIONS */}
                    {platform === "ios" && (
                        <div className="flex flex-col animate-fade-in-up items-center text-center py-8"
                             style={{animationDuration: '0.4s'}}>
                            <div
                                className="w-16 h-16 rounded-full bg-shrwd-border flex items-center justify-center mb-6">
                                <Smartphone className="w-8 h-8 text-shrwd-subtext"/>
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-3">iOS Build in Progress</h3>
                            <p className="text-shrwd-subtext text-sm max-w-sm leading-relaxed mb-8">
                                The iOS version of SHRWD is currently undergoing native architecture refinements.
                                Distribution to Apple devices will be unlocked in a future testing phase.
                            </p>
                            <div
                                className="inline-flex items-center gap-2 bg-white/5 border border-shrwd-border rounded-lg px-4 py-2 text-xs font-bold tracking-widest text-shrwd-muted uppercase">
                                <div className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse"></div>
                                Status: In Development
                            </div>
                        </div>
                    )}

                    {/* ANDROID */}
                    {platform === "android" && (
                        <div className="flex flex-col animate-fade-in-up items-center text-center py-8"
                             style={{animationDuration: '0.4s'}}>
                            <div
                                className="w-16 h-16 rounded-full bg-shrwd-border flex items-center justify-center mb-6">
                                <Wrench className="w-8 h-8 text-shrwd-subtext"/>
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-3">Next version on its way</h3>
                            <p className="text-shrwd-subtext text-sm max-w-sm leading-relaxed">
                                Beta 2 has been withdrawn because some of its monthly totals are wrong. The next
                                version will be here when it&apos;s ready.
                            </p>
                            <p className="text-shrwd-subtext text-sm max-w-sm leading-relaxed mt-4">
                                Already have it? Please don&apos;t uninstall it or restore a backup in it, as either
                                could lose your data.
                            </p>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}