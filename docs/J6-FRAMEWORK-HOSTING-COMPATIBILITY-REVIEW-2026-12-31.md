# SAMRUDDHI — J6 Framework and Hosting Compatibility Review

**Date:** 31 December 2026  
**Status:** Technical research review — preliminary; proof-of-concept validation still required  
**Scope:** Official framework, Supabase SSR, Cloudflare Workers, and Capacitor documentation  
**Effect:** Does not authorize production deployment, paid infrastructure, or a final hosting lock-in.

## 1. Executive result

The original stack direction remains technically plausible, but the Cloudflare deployment path needs an update before application scaffolding is finalized.

- **Next.js:** remains a viable application framework.
- **Cloudflare Workers:** current Cloudflare documentation recommends **vinext** for new Next.js applications. OpenNext remains documented primarily for maintaining existing OpenNext applications or where a compatibility gap prevents migration.
- **Supabase Auth with Next.js SSR:** supported through cookie-based sessions using `@supabase/ssr`; the browser and server clients have distinct responsibilities. Session refresh must be implemented using the Next.js-version-appropriate Proxy/Middleware convention.
- **Capacitor Android:** remains a viable Android packaging path. Current Capacitor documentation identifies Android as an officially supported platform. Exact Capacitor major version must be matched to the selected Node.js and Android Studio environment.
- **No provider deployment or paid resource was created during this review.**

## 2. Official-source findings

### 2.1 Next.js on Cloudflare

Cloudflare's current Workers framework guide recommends vinext for new Next.js applications on Workers. The same documentation identifies OpenNext as a path for existing OpenNext applications where migration or compatibility constraints apply.

Decision implication:
- Do not automatically scaffold the project using an older OpenNext-first assumption.
- Build a small compatibility proof of concept with the currently recommended vinext path.
- Validate required application features and dependencies before committing the production application architecture.
- Keep OpenNext as a documented fallback only if the proof of concept identifies a specific vinext compatibility gap and OpenNext resolves it.

### 2.2 Supabase SSR and authentication

Supabase's current SSR guidance uses `@supabase/ssr` for cookie-backed sessions in SSR frameworks such as Next.js. It distinguishes browser clients from server clients. The server-side session refresh mechanism must match the installed Next.js major version; Next.js 16 uses `proxy.ts`, while Next.js 15 and earlier use `middleware.ts`.

Security implications:
- Use the publishable key in the browser where appropriate; never expose service-role credentials in browser or Android bundles.
- Verify identity server-side before privileged operations.
- Treat client-supplied role, Group ID, Member ID, and financial amounts as untrusted.
- This review does not design or approve SAMRUDDHI's final RLS policies; those remain a separate security-design gate.

### 2.3 Capacitor Android

Capacitor remains suitable as the planned native Android container for the web application. Capacitor's support policy lists different minimum Node.js and Android Studio versions by Capacitor major version. The exact major version must be chosen after checking the actual development machine and Android toolchain.

Decision implication:
- Do not pin Capacitor packages until the local Node.js, JDK, Android Studio, and Android SDK versions are checked together.
- Android build/signing and release configuration remain later verification tasks.

## 3. Proposed compatibility validation

Before final stack lock-in, create a disposable, non-production proof of concept and verify:

1. Clean install and reproducible lockfile.
2. Local development and production build.
3. Cloudflare Workers local preview using the recommended vinext path.
4. Next.js route handlers, server rendering, server actions and required runtime APIs used by the application.
5. Supabase SSR cookie creation, refresh, logout, and server-side identity verification using a non-production test project or mocked test harness.
6. No service-role secret or privileged credential in browser bundles or source control.
7. Capacitor Android debug build against the available Android toolchain.
8. Automated lint, typecheck, unit-test and dependency-audit checks.

## 4. Open limitations

This is a documentation review, not an executed compatibility test. No app workspace, Supabase project, Cloudflare Worker, R2 bucket, Android package, production secret, or live financial data was created or changed.

The final hosting/framework selection remains conditional on proof-of-concept results and the approved technical architecture. The project must not infer that Cloudflare, Supabase, or Capacitor compatibility is proven merely because official integration documentation exists.

## 5. Official references reviewed

- Cloudflare Workers — Next.js: https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/
- Cloudflare Workers — OpenNext adapter: https://developers.cloudflare.com/workers/framework-guides/web-apps/opennext/
- OpenNext Cloudflare compatibility: https://opennext.js.org/cloudflare
- Supabase — Server-side rendering: https://supabase.com/docs/guides/auth/server-side
- Supabase — Create a client for SSR: https://supabase.com/docs/guides/auth/server-side/creating-a-client?framework=nextjs
- Capacitor — Android: https://capacitorjs.com/docs/android
- Capacitor — Support policy: https://capacitorjs.com/docs/main/reference/support-policy

## 6. Status

**J6:** Official documentation review completed for this pass; proof-of-concept compatibility validation remains OPEN.  
**Gate 1:** No change; remains OPEN.  
**Financial design gates:** No change; remain OPEN where previously recorded.
