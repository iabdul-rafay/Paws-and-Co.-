"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AuthCard } from "@/components/auth/auth-card";
import { OAuthButtons } from "@/components/auth/oauth-buttons";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/lib/store/auth-store";

export default function SignUpPage() {
  const router = useRouter();
  const signUpWithEmail = useAuthStore((s) => s.signUpWithEmail);
  const sendPhoneOtp = useAuthStore((s) => s.sendPhoneOtp);
  const verifyPhoneOtp = useAuthStore((s) => s.verifyPhoneOtp);

  const [mode, setMode] = useState<"email" | "phone">("email");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const finishOnboarding = () => router.push("/pets/new?onboarding=1");

  const submitEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!name.trim() || !email.trim() || password.length < 6) {
      setError("Fill in your name, email, and a password of at least 6 characters.");
      return;
    }
    const res = signUpWithEmail(name.trim(), email.trim(), password);
    if (!res.ok) return setError(res.error ?? "Something went wrong.");
    finishOnboarding();
  };

  const submitPhoneStart = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (phone.trim().length < 7) return setError("Enter a valid phone number.");
    sendPhoneOtp(phone.trim());
    setOtpSent(true);
  };

  const submitOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const res = verifyPhoneOtp(otp.trim());
    if (!res.ok) return setError(res.error ?? "Invalid code.");
    finishOnboarding();
  };

  return (
    <AuthCard
      title="Create your account"
      subtitle="Join 50,000+ pet parents finding playdates and community."
      footer={
        <>
          Already have an account?{" "}
          <Link href="/auth/sign-in" className="font-semibold text-primary">
            Sign in
          </Link>
        </>
      }
    >
      <div className="mb-5 flex rounded-full bg-muted p-1">
        <button
          className={`flex-1 rounded-full py-2 text-sm font-heading font-medium transition-colors ${mode === "email" ? "bg-surface text-ink shadow-soft" : "text-muted-foreground"}`}
          onClick={() => { setMode("email"); setError(null); }}
        >
          Email
        </button>
        <button
          className={`flex-1 rounded-full py-2 text-sm font-heading font-medium transition-colors ${mode === "phone" ? "bg-surface text-ink shadow-soft" : "text-muted-foreground"}`}
          onClick={() => { setMode("phone"); setError(null); }}
        >
          Phone
        </button>
      </div>

      {error && (
        <div className="mb-4 rounded-md bg-danger/10 px-3 py-2 text-sm text-danger">{error}</div>
      )}

      {mode === "email" && (
        <form onSubmit={submitEmail} className="space-y-3">
          <Field label="Full name" value={name} onChange={setName} placeholder="Sarah Khan" />
          <Field label="Email" type="email" value={email} onChange={setEmail} placeholder="you@example.com" />
          <Field label="Password" type="password" value={password} onChange={setPassword} placeholder="At least 6 characters" />
          <Button type="submit" className="w-full" size="lg">Create account</Button>
        </form>
      )}

      {mode === "phone" && !otpSent && (
        <form onSubmit={submitPhoneStart} className="space-y-3">
          <Field label="Phone number" type="tel" value={phone} onChange={setPhone} placeholder="+92 300 1234567" />
          <Button type="submit" className="w-full" size="lg">Send code</Button>
        </form>
      )}

      {mode === "phone" && otpSent && (
        <form onSubmit={submitOtp} className="space-y-3">
          <p className="text-sm text-muted-foreground">
            Enter the 6-digit code we sent to <span className="text-ink">{phone}</span>.
            <br />
            <span className="text-xs">(Demo mode — any 6 digits work, e.g. 123456)</span>
          </p>
          <Field label="Verification code" value={otp} onChange={setOtp} placeholder="123456" />
          <Button type="submit" className="w-full" size="lg">Verify &amp; continue</Button>
        </form>
      )}

      <div className="my-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-border" />
        <span className="text-xs text-muted-foreground">or continue with</span>
        <div className="h-px flex-1 bg-border" />
      </div>

      <OAuthButtons />
    </AuthCard>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-ink">{label}</span>
      <input
        type={type}
        required
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-ink placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-secondary"
      />
    </label>
  );
}
