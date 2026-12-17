import React from 'react';
import { MotionConfig } from 'framer-motion';
import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/600.css';
import '@fontsource/space-grotesk/700.css';
import '@fontsource/plus-jakarta-sans/400.css';
import '@fontsource/plus-jakarta-sans/500.css';
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/plus-jakarta-sans/700.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/jetbrains-mono/600.css';
import '@/styles/globals.css';

export default function App({ Component, pageProps }) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="font-sans min-h-screen bg-obsidian text-slate-100">
        <Component {...pageProps} />
      </div>
    </MotionConfig>
  );
}
