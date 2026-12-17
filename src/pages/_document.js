import { Html, Head, Main, NextScript } from 'next/document';
import { withBasePath } from '@/utils/basePath';

export default function Document() {
  return (
    <Html lang="en" className="dark">
      <Head>
        <meta charSet="utf-8" />
        <meta name="theme-color" content="#030712" />
        <link rel="icon" type="image/svg+xml" href={withBasePath('/favicon.svg')} />
      </Head>
      <body className="bg-obsidian text-slate-100 antialiased selection:bg-electric-500/35">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
