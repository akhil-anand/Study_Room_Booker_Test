"use client";

import { useState, type FormEvent } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { BookOpen01Icon } from "@hugeicons/core-free-icons";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Room } from "./room";

export const sessionKey = "study-room-booker-demo-session";
export const demoEmail = "alex@example.com";
const demoPassword = "Study123!";

export function DemoLogin({ onSuccess }: { onSuccess: () => void }) {
  const [invalid, setInvalid] = useState(false);

  function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const email = String(fields.get("email")).trim().toLowerCase();
    if (email !== demoEmail || fields.get("password") !== demoPassword) {
      setInvalid(true);
      toast.error("Use the demo email and password shown below the form.");
      return;
    }
    try {
      localStorage.setItem(sessionKey, demoEmail);
    } catch {
      toast.warning("Storage is unavailable. You’ll need to sign in again after refreshing.");
    }
    onSuccess();
  }

  return (
    <main className="grid min-h-dvh place-items-center px-4 py-8">
      <article className="w-full max-w-md">
        <div className="hidden sm:block"><Room id={0} /></div>
        <div className="p-6 sm:p-8">
          <div className="flex items-center gap-2 font-bold text-primary">
            <HugeiconsIcon icon={BookOpen01Icon} size={22} />
            Study Room Booker
          </div>
          <h1 className="mt-5 mb-2 text-3xl">Welcome back</h1>
          <p className="text-sm">Sign in to find a room or manage your bookings.</p>
          <form className="mt-6 grid gap-2" onSubmit={signIn} noValidate
            onChange={() => setInvalid(false)} aria-describedby="demo-details">
            <label className="block border-0 p-0 text-sm font-semibold" htmlFor="email">Email</label>
            <input id="email" name="email" type="email" autoComplete="username" required
              aria-invalid={invalid} placeholder="you@example.com"
              className="m-0 mb-3 h-11 cursor-text rounded-xl border border-neutral-300 px-3 font-normal aria-invalid:border-red-500" />
            <label className="block border-0 p-0 text-sm font-semibold" htmlFor="password">Password</label>
            <input id="password" name="password" type="password" autoComplete="current-password"
              required aria-invalid={invalid} placeholder="Enter password"
              className="m-0 h-11 cursor-text rounded-xl border border-neutral-300 px-3 font-normal aria-invalid:border-red-500" />
            <Button type="submit" className="mt-4">Sign in</Button>
          </form>
          <p id="demo-details" className="mt-5 text-center text-xs leading-5">
            Demo account · <span className="select-all">{demoEmail}</span>
            <br />Password · <span className="select-all">{demoPassword}</span>
          </p>
        </div>
      </article>
    </main>
  );
}
