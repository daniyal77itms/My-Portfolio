import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <>
      <Head>
        <title>404 — Page Not Found | Daniyal Ahmed</title>
      </Head>
      <main className="min-h-screen flex items-center justify-center px-4 bg-obsidian text-slate-100">
        <div className="max-w-md w-full glass-panel rounded-3xl p-8 text-center border border-slate-800/90">
          <p className="font-mono text-sm text-cyanGlow-400 tracking-widest uppercase">
            Error 404
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold text-white">
            Page Not Found
          </h1>
          <p className="mt-3 text-sm text-slate-400 leading-relaxed">
            The page you requested does not exist or has been moved.
          </p>
          <div className="mt-7">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-electric-600 to-cyanGlow-500 shadow-glow"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Portfolio</span>
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
