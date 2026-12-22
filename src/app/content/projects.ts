import type { Project } from './models';

/**
 * Projects (PRD §6.6 / §8).
 *
 * Periods are deliberately "Panasonic · 2022–2026" rather than invented year
 * ranges — the résumé does not date the individual internal systems (PRD §11 Q3).
 * The five internal systems carry no links: they are proprietary, and a dead
 * button is worse than none (PRD FR-6.6).
 */
export const PROJECTS: readonly Project[] = [
  {
    slug: 'stm32-rng-console',
    title: 'STM32 Nucleo — random number generator and serial console app',
    period: '2026',
    summary:
      'Learning embedded development on an STM32 Nucleo-H753ZI: a xorshift random number generator running on the board, and a desktop app I built to read its output.',
    bullets: [
      'Flashed firmware with a 32-bit xorshift pseudo-random number generator to the board and read its output in my own console app.',
      'The generator runs from a typed command that sets the seed, how many numbers to return and whether to print them in hex.',
      'Checked the board against a separate xorshift32 implementation: with the same seed, all ten numbers matched.',
      'The desktop app is built with Tauri 2: Rust handles the serial port and logging, TypeScript the window. It talks to the board over UART through the ST-Link USB port.',
      'It shows text and binary data, reconnects after an unplug and logs the exact bytes received; a GitHub Actions workflow tests it on Windows and builds the installers.',
      'Built with AI-assisted development tools.',
    ],
    tags: ['STM32', 'Embedded', 'UART', 'Rust', 'Tauri', 'TypeScript'],
    domain: 'embedded',
    featured: true,
    repoUrl: 'https://github.com/mdaizal/stm32_app',
  },
  {
    slug: 'taprakit',
    title: 'Taprakit — serverless link-in-bio app on AWS',
    period: '2026',
    summary:
      'A simpler Linktree for my own links: a public page of social and affiliate links that counts visits and clicks by the social platform they came from.',
    bullets: [
      'ASP.NET Core (.NET 10) Minimal API runs on AWS Lambda (arm64) behind an API Gateway HTTP API, throttled to cap runaway cost.',
      'Data lives in one on-demand DynamoDB table (single-table design) with point-in-time recovery and deletion protection; counters are kept per day and store no IP addresses.',
      'The React + TypeScript site is served from a private S3 bucket through CloudFront with Origin Access Control; a CloudFront Function handles app routes, and path-based routing puts the site and API on one origin, so no CORS.',
      'Defined in two CloudFormation stacks, with a least-privilege IAM role for the Lambda, the Google sign-in secret in SSM Parameter Store and logs in CloudWatch.',
      'Custom domain on an ACM certificate validated through Cloudflare DNS; the owner signs in with Google OAuth.',
      'API covered by xUnit integration tests against DynamoDB Local in Docker; front end tested with Vitest and React Testing Library.',
    ],
    tags: ['AWS', 'Lambda', 'API Gateway', 'DynamoDB', 'CloudFront', 'CloudFormation', '.NET 10'],
    domain: 'aws',
    featured: true,
    repoUrl: 'https://github.com/mdaizal/taprakit',
    liveUrl: 'https://taprakit.link',
  },
  {
    slug: 'portfolio-site-aws',
    title: 'Portfolio site on AWS (this site)',
    period: '2026',
    summary:
      'A prerendered Angular site published to AWS Amplify Hosting from the AWS CLI — built to be the first real AWS artifact.',
    bullets: [
      'Hosted on AWS Amplify Hosting in ap-southeast-2, which serves the static build over HTTPS from a managed CDN.',
      'Moved off the planned S3 + CloudFront design when new CloudFront resources were blocked pending account verification; Amplify gave a working HTTPS host without waiting.',
      'Published as a manual deployment: the build output is zipped, uploaded to a pre-signed URL and released with the AWS CLI, using short-lived credentials from aws login rather than stored access keys.',
      'Amplify custom headers send HSTS, a strict Content-Security-Policy (script-src self, frame-ancestors none) and nosniff on every response, and unknown paths return a real 404 page.',
      'Prerendered at build time, so every route ships real HTML with no server to run or patch.',
      'Lint, unit tests, content validation and bundle budgets are all checked before anything is published.',
    ],
    tags: ['AWS', 'Amplify Hosting', 'AWS CLI', 'Angular', 'Prerendering'],
    domain: 'aws',
    featured: true,
    repoUrl: 'https://github.com/mdaizal/mdaizal.github.io',
  },
  {
    slug: 'dam-haji-game',
    title: 'Dam Haji — Malay checkers in the browser',
    period: '2026',
    summary:
      'A browser version of the traditional Malaysian board game, published as a static site on a private S3 bucket behind CloudFront.',
    bullets: [
      'Plays on a 12 × 12 classic board or an 8 × 8 standard board, against a second player or a computer opponent.',
      'The computer opponent uses Minimax search with alpha-beta pruning, at three difficulty levels.',
      'Implements the traditional Saman penalty rule alongside forced and multi-jump captures.',
      'Plain HTML, CSS and JavaScript with no build step; sound effects are synthesised with the Web Audio API rather than loaded from files.',
      'Infrastructure is one CloudFormation stack: a private, encrypted S3 bucket that only the CloudFront distribution can read through an Origin Access Control, with HTTPS enforced.',
      'Built with AI-assisted development tools.',
    ],
    tags: ['JavaScript', 'AWS', 'S3', 'CloudFront', 'CloudFormation'],
    domain: 'aws',
    repoUrl: 'https://github.com/mdaizal/dam-haji-game',
    liveUrl: 'https://dhhwhs5isbr2n.cloudfront.net/',
  },
  {
    slug: 'inventory-transfer-ticketing',
    title: 'Inventory Transfer Ticketing & Workflow Approval',
    period: 'Panasonic · 2022–2026',
    summary:
      'Replaced a manual, paper-driven transfer process with a ticketing system whose approval flow runs itself.',
    bullets: [
      'Reduced a manual processing cycle from 2 days to about 20 minutes.',
      'Modelled the approval chain as a workflow so sign-off order and audit history were automatic.',
      'Built on C#, ASP.NET and MS SQL Server, hosted on IIS alongside the other plant systems.',
      'Used daily by production and logistics staff as part of normal material movement.',
    ],
    tags: ['C#', 'ASP.NET', 'SQL Server', 'Workflow', 'IIS'],
    domain: 'dotnet',
    featured: true,
  },
  {
    slug: 'real-time-bidding-application',
    title: 'Real-Time Internal Bidding Application',
    period: 'Panasonic · 2022–2026',
    summary:
      'An internal bidding tool where bids appear live for every participant, removing the manual coordination the process used to need.',
    bullets: [
      'Used Entity Framework Core for the data layer and SignalR for live bid updates.',
      'Removed the need for staff to coordinate bids manually or check with each other for the current state.',
      'Real-time updates meant no refresh loop and no stale views during an active bidding window.',
    ],
    tags: ['C#', 'EF Core', 'SignalR', 'Real-time', 'SQL Server'],
    domain: 'dotnet',
    featured: true,
  },
  {
    slug: 'visitor-management-system',
    title: 'Visitor Management System',
    period: 'Panasonic · 2022–2026',
    summary:
      'Site access records for everyone entering a working manufacturing plant, including commercial traffic.',
    bullets: [
      'Handles 100+ daily visitors alongside logistics vehicles and scrap lorries.',
      'Records check-in and check-out so site access can be accounted for and audited.',
      'Covered non-employee traffic that a visitor-only system would have missed.',
    ],
    tags: ['C#', 'ASP.NET', 'SQL Server', 'Access control'],
    domain: 'dotnet',
  },
  {
    slug: 'scrap-weighbridge-compliance',
    title: 'Scrap Weighbridge Compliance System',
    period: 'Panasonic · 2022–2026',
    summary: 'Weight capture for scrap movements, producing the records Customs compliance requires.',
    bullets: [
      'Records lorry weight before and after scrap loading.',
      'Produces the weight records needed to satisfy Customs compliance requirements.',
      'Removed manual weight reconciliation from the scrap disposal process.',
    ],
    tags: ['C#', 'ASP.NET', 'SQL Server', 'Compliance'],
    domain: 'dotnet',
  },
  {
    slug: 'workflow-engine-rollout',
    title: 'Workflow Engine Rollout / Legacy Modernisation',
    period: 'Panasonic · 2022–2026',
    summary:
      'Bridged legacy systems into a modern workflow engine so approvals stopped depending on manual handoffs.',
    bullets: [
      'Built REST APIs that let legacy applications participate in the new workflow engine.',
      'Standardised business approval processes across the organisation rather than one team at a time.',
      'Modernised legacy applications without a full rewrite of systems still in daily use.',
    ],
    tags: ['C#', 'REST APIs', 'ASP.NET', 'Integration', 'Legacy modernisation'],
    domain: 'dotnet',
  },
];
