"use client";

import { SubmitButton } from "@/components/submit-button";
import { createClient } from "@/utils/client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export function EmailSentToSpamNoticeCard() {
    return <div className="mt-4 text-sm text-muted-foreground bg-muted/30 border border-border rounded-md p-4">
        <strong className="text-foreground">Note: </strong>
        We're currently experiencing an issue where our emails may end up in your spam or promotions folder.
        If this happens, please mark them as "Not spam" to ensure you receive future messages.
    </div>
}

export default function VerifyOtpFrame({ email }: { email: string }) {
    const router = useRouter();
    const supabase = createClient();

    async function verifyOtp(email, token) {
        const { data, error } = await supabase.auth.verifyOtp({ email, token, type: 'email' });

        if (error) {
            return {
                success: false,
                error: error,
                error_code: error.code
            };
        }

        return {
            success: true,
            token,
        };
    }

    const handleVerify = async (formData: FormData) => {
        const result = await verifyOtp(email, formData.get("otp") as string);

        if (!result.success) {
            toast.error("Verification failed", { description: result.error?.message });
            return;
        }

        toast.success("Email verified successfully!");

        router.push("/profile");
    };

    const resendOtp = async () => {
        const { error } = await supabase.auth.resend({
            type: "signup",
            email,
        });

        if (error) {
            toast.error("Couldn’t resend code", { description: error.message });
            return;
        }

        toast.success("Verification code resent!");
    };

    return (
        <div className="flex items-center justify-center p-4">
            <div className="w-full max-w-md space-y-8">
                <div className="text-center">
                    <h2 className="mt-6 text-3xl font-bold tracking-tight">
                        Verify Your Email
                    </h2>
                    <p className="mt-2 text-sm text-muted-foreground">
                        Enter the verification code we emailed you.
                    </p>
                    <p className="mt-2 text-xs text-muted-foreground">
                        Didn&apos;t get the code? Check your spam or promotions folder, or{" "}
                        <button
                            type="button"
                            onClick={resendOtp}
                            className="hover:text-primary font-medium underline text-left inline p-0 bg-transparent border-none"
                        >
                            resend confirmation email
                        </button>
                        .
                    </p>
                </div>

                <form className="mt-8 space-y-6 bg-card p-8 rounded-lg border shadow-sm">
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <label
                                htmlFor="otp"
                                className="block text-sm font-medium text-foreground"
                            >
                                Verification Code
                            </label>
                            <input
                                id="otp"
                                name="otp"
                                type="text"
                                inputMode="numeric"
                                autoComplete="one-time-code"
                                placeholder="123456"
                                required
                                className="w-full px-3 py-2 border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary tracking-[0.3em]"
                            />
                            <p className="text-xs text-muted-foreground">
                                Enter the 6-digit code from your email ({email}). It may take a minute to arrive.
                            </p>
                        </div>
                    </div>

                    <SubmitButton pendingText="Verifying..." formAction={handleVerify}>
                        Verify
                    </SubmitButton>
                </form>
            </div>
        </div>
    );
}
