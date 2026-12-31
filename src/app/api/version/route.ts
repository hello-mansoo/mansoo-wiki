// The version that is live now, for pages opened before it (src/wiki/reader/newVersion.ts). A file made by the build: no function runs.
export const dynamic = 'force-static';
export const GET = () => Response.json({ version: process.env.NEXT_PUBLIC_VERSION });
