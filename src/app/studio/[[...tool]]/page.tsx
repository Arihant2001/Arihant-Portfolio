import Link from "next/link";
import { ArrowLeft, KeyRound, Lock } from "lucide-react";
import { isSanityConfigured } from "@/sanity/env";
import { StudioClient } from "@/components/StudioClient";

export const metadata = {
  title: "Private CMS Studio — Arihant Jain",
};

export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <div className="min-h-screen bg-[#121212] text-[#F5F5F7] flex items-center justify-center p-6">
        <div className="max-w-lg w-full rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl shadow-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1 text-xs font-medium text-amber-400">
            <Lock className="h-3.5 w-3.5" />
            <span>Private Sanity CMS Setup</span>
          </div>

          <h1 className="mt-4 text-2xl font-semibold tracking-tight text-white">
            Connect Sanity.io to edit your portfolio at{" "}
            <span className="text-amber-300">/studio</span>
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Your site is currently using built-in default content. Once linked,
            only you can sign in with your Google/GitHub Sanity account to edit
            taglines, experience, projects, and upload new cover images.
          </p>

          <ol className="mt-5 space-y-2.5 text-sm text-zinc-300 list-decimal list-inside">
            <li>
              Create a free project at{" "}
              <a
                href="https://www.sanity.io/manage"
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-300 underline underline-offset-4"
              >
                sanity.io/manage
              </a>
              .
            </li>
            <li>
              In Sanity Manage → <strong>API → CORS Origins</strong>, add{" "}
              <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs">
                http://localhost:3000
              </code>{" "}
              (and your Vercel URL) with <strong>Allow credentials</strong>.
            </li>
            <li>
              Copy <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs">.env.example</code>{" "}
              to <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs">.env.local</code>{" "}
              and set <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs">NEXT_PUBLIC_SANITY_PROJECT_ID</code>.
            </li>
          </ol>

          <div className="mt-6 rounded-xl border border-white/10 bg-black/40 p-4 font-mono text-xs text-zinc-300 flex items-center gap-2.5">
            <KeyRound className="h-4 w-4 shrink-0 text-amber-400" />
            <span>NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id</span>
          </div>

          <div className="mt-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-medium text-white hover:border-amber-400/50 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Portfolio</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <StudioClient />;
}
