import { execSync } from 'node:child_process';

const repoName = process.env.GITHUB_REPOSITORY
  ? `/${process.env.GITHUB_REPOSITORY.split('/')[1]}`
  : '/MY_Portfolio';

const basePath =
  process.env.NEXT_PUBLIC_BASE_PATH !== undefined
    ? process.env.NEXT_PUBLIC_BASE_PATH
    : repoName;

console.log(`Building static export for GitHub Pages with basePath="${basePath}"...`);

execSync('npx next build', {
  stdio: 'inherit',
  env: {
    ...process.env,
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
});
