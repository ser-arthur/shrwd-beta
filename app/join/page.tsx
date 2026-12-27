import type { Metadata } from "next";
import Link from "next/link";
import JoinForm from "./JoinForm";
import { betaOwner, KEEP_MONTHS } from "../../lib/betaRequest";

export const metadata: Metadata = {
    title: "Request beta access | Shrwd",
    description: "Shrwd is a budgeting app that reads your bank statements. Ask to join the private beta on Android.",
};

export default function JoinPage() {
    const owner = betaOwner();

    return (
        <main className="flex min-h-[100dvh] flex-col items-center px-4 py-12 sm:py-20 bg-shrwd-bg">
            <div className="w-full max-w-[460px] flex flex-col">
                <p className="text-3xl tracking-tighter font-logo lowercase flex items-baseline justify-center select-none mb-10">
                    shrwd<span className="text-[#50C878] ml-[1px] text-4xl leading-none">.</span>
                </p>

                <div className="text-center mb-10 px-2">
                    <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight mb-4">Request beta access</h1>
                    <p className="text-shrwd-subtext leading-relaxed">
                        Shrwd is a budgeting app that works from the statements your bank already gives you, so there&apos;s no
                        bank login to hand over.
                    </p>
                    <p className="text-shrwd-subtext leading-relaxed mt-4">
                        It&apos;s in private beta, on Android only for now. Invites go out in small groups when the next
                        version is ready.
                    </p>
                </div>

                <div className="bg-shrwd-card border border-shrwd-border rounded-2xl p-6 sm:p-8">
                    {owner ? <JoinForm /> : (
                        <p className="text-center text-shrwd-subtext text-sm leading-relaxed">
                            Requests aren&apos;t open yet. Please check back soon.
                        </p>
                    )}
                </div>

                {owner && (
                    <section className="mt-8 px-2 text-xs text-shrwd-subtext leading-relaxed flex flex-col gap-3">
                        <h2 className="text-sm font-medium text-shrwd-text">What happens to your details</h2>
                        <p>
                            They go to {owner.name}, who makes Shrwd, and are used only to run this beta. By sending them you
                            agree to that. They&apos;re deleted after {KEEP_MONTHS} months, or when the beta ends if that&apos;s sooner.
                        </p>
                        <p>
                            Vercel runs this page and Resend delivers the request by email, so both handle your details and
                            may do so in the US.
                        </p>
                        <p>
                            To see, correct or delete them, or to change your mind, email{" "}
                            <a href={`mailto:${owner.email}`} className="text-shrwd-text underline underline-offset-2 break-all">{owner.email}</a>.
                            You can also complain to the{" "}
                            <a href="https://ico.org.uk/make-a-complaint/" className="text-shrwd-text underline underline-offset-2">ICO</a>,
                            the UK&apos;s data protection regulator.
                        </p>
                    </section>
                )}

                <p className="mt-10 text-center text-sm text-shrwd-subtext">
                    Already have a key?{" "}
                    <Link href="/" className="text-shrwd-text underline underline-offset-2">Sign in</Link>
                </p>
            </div>
        </main>
    );
}
