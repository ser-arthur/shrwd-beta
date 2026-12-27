import type { Metadata } from "next";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import JoinForm from "./JoinForm";
import { betaOwner, KEEP_MONTHS } from "../../lib/betaRequest";

export const metadata: Metadata = {
    title: "Request beta access | Shrwd",
    description: "Shrwd is a budgeting app that works by importing your bank statements.",
};

function Intro() {
    return (
        <div className="text-center mb-10 px-2">
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight mb-4">Request beta access</h1>
            <p className="text-shrwd-subtext leading-relaxed">
                Shrwd is a budgeting app that works by importing your bank statements.
            </p>
            <p className="text-shrwd-subtext leading-relaxed mt-4">
                It&apos;s in private beta, on Android only for now. Invites go out in small groups when the next version is
                ready.
            </p>
        </div>
    );
}

function Details({ email }: { email: string }) {
    return (
        <>
            <details className="group mt-6 text-sm text-shrwd-subtext">
                <summary className="flex items-center justify-center gap-1.5 cursor-pointer list-none [&::-webkit-details-marker]:hidden hover:text-shrwd-text transition-colors">
                    What happens to your details?
                    <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" aria-hidden />
                </summary>
                <p className="mt-3 px-2 text-center leading-relaxed">
                    They go to the Shrwd team and are only used to run this beta. By sending them, you agree to that.
                    They&apos;re deleted after {KEEP_MONTHS} months, or when the beta ends. To remove them sooner, email{" "}
                    <a href={`mailto:${email}`} className="text-shrwd-text underline underline-offset-2 wrap-anywhere">{email}</a>.
                </p>
            </details>
            <SignIn />
        </>
    );
}

function SignIn() {
    return (
        <p className="mt-10 text-center text-sm text-shrwd-subtext">
            Already have a key?{" "}
            <Link href="/" className="text-shrwd-text underline underline-offset-2">Sign in</Link>
        </p>
    );
}

export default function JoinPage() {
    const owner = betaOwner();

    return (
        <main className="flex min-h-[100dvh] flex-col items-center px-4 py-12 sm:py-20 bg-shrwd-bg">
            <div className="w-full max-w-[460px] flex flex-col">
                <p className="text-3xl tracking-tighter font-logo lowercase flex items-baseline justify-center select-none mb-10">
                    shrwd<span className="text-[#50C878] ml-[1px] text-4xl leading-none">.</span>
                </p>

                {owner ? <JoinForm intro={<Intro />} details={<Details email={owner.email} />} /> : (
                    <>
                        <Intro />
                        <p className="text-center text-shrwd-text">Requests aren&apos;t open yet. Please check back soon.</p>
                        <SignIn />
                    </>
                )}
            </div>
        </main>
    );
}
