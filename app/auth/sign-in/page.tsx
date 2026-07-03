"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AuthCard } from "@/components/auth/auth-card";
import { OAuthButtons } from "@/components/auth/oauth-buttons";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/lib/store/auth-store";

export default function SignInPage() {
  const router = useRouter();
  const signInWithEmail = useAuthStore((s) => s.signInWithEmail);
  const sendPhoneOtp = useAuthStore((s) => s.sendPhoneOtp);
  const verifyPhoneOtp = useAuthStore((s) => s.verifyPhoneOtp);

  const [mode, setMode] = useState<"email" | "phone">("email");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submitEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const res = signInWithEmail(email.trim(), password);
    if (!res.ok) return setError(res.error ?? "Something went wrong.");
    router.push("/home");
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
    router.push("/home");
  };

  return (
    <AuthCard
      title="Welcome back"
      subtitle="Sign in to see your pets, playdates, and community."
      footer={
        <>
          New to PetPal Connect?{" "}
          <Link href="/auth/sign-up" className="font-semibold text-primary">
            Create an account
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

      {error && <div className="mb-4 rounded-md bg-danger/10 px-3 py-2 text-sm text-danger">{error}</div>}

      <div className="mb-4 rounded-md bg-secondary/10 px-3 py-2 text-xs text-secondary-foreground">
        Demo tip: try <strong>sarah.milo@demo.app</strong> / any password isn&apos;t needed for seed
        accounts — or just sign up fresh.
      </div>

      {mode === "email" && (
        <form onSubmit={submitEmail} className="space-y-3">
          <Field label="Email" type="email" value={email} onChange={setEmail} placeholder="you@example.com" />
          <Field label="Password" type="password" value={password} onChange={setPassword} placeholder="••••••••" />
          <Button type="submit" className="w-full" size="lg">Sign in</Button>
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
            Enter the 6-digit code sent to <span className="text-ink">{phone}</span>.
            <br />
            <span className="text-xs">(Demo mode — any 6 digits work)</span>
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
