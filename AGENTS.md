# AGENTS.md — AniStix

<!-- BEGIN:nextjs-agent-rules -->
## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions,
and file structure may all differ from your training data.
Read the relevant guide in `node_modules/next/dist/docs/`
before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev`.
Preserve it when modifying this file.
<!-- END:nextjs-agent-rules -->

## 1. Project Overview

AniStix is an open-source, anime-inspired sticker library
for React and Next.js, providing an interactive platform
for discovering, previewing, customizing, and integrating
stickers into modern web applications.

Repository: https://github.com/holyarsenic/AniStix

The project combines anime, manga, halftone aesthetics,
Y2K internet culture, and developer humor.

Core principles:

- Developer-first experience.
- Expressive and distinctive artwork.
- Simple component integration.
- Lightweight and reusable components.
- Accessibility and performance.
- Open-source maintainability.
- Consistent visual identity.

## 2. Technology Stack

- Next.js 16
- React 19
- TypeScript 5
- Tailwind CSS 4
- pnpm workspaces
- ESLint 9
- tsup
- SVG and WebP assets

Always use the versions declared in package manifests.
Do not upgrade or replace technologies without explicit
approval.

## 3. Project Architecture

- `src/` — Next.js website and sticker workbench.
- `packages/anistix/` — Reusable React sticker library.
- `packages/anistix/src/index.ts` — Public package exports.
- `packages/anistix/src/assets/` — Sticker artwork.
- `packages/anistix/dist/` — Generated package output.
- `package.json` — Root configuration and scripts.
- `pnpm-workspace.yaml` — Workspace configuration.
- `README.md` — Project documentation.

The website consumes the local `anistix` package through
`workspace:*`.

Rules:

- Inspect the actual directory structure before editing.
- Never assume that a file or component exists.
- Do not duplicate library components inside the website.
- Keep website-specific logic outside the sticker library.
- Never manually edit generated distribution files.
- Maintain clear separation between UI, logic, and assets.

## 4. Development Commands

Use pnpm exclusively.

```sh
# Install dependencies
pnpm install --frozen-lockfile

# Start development server
pnpm dev

# Run ESLint
pnpm lint

# Check TypeScript
pnpm exec tsc --noEmit

# Build sticker library
pnpm --filter anistix build

# Watch sticker library
pnpm --filter anistix dev

# Production build
pnpm build

# Start production server
pnpm start
```

Do not introduce npm or yarn lockfiles.

Only modify the lockfile when dependency changes
are intentional.

## 5. Agent Behavior

Before implementing any change:

1. Understand the user's actual requirements.
2. Read relevant files and existing implementations.
3. Inspect the current Git status.
4. Understand affected dependencies and components.
5. Follow established architectural patterns.
6. Implement the smallest complete solution.
7. Verify the implementation.
8. Review the final diff.

Always:

- Preserve existing functionality.
- Respect existing user changes.
- Prefer simple, maintainable solutions.
- Reuse existing components and utilities.
- Fix the root cause instead of hiding symptoms.
- Report errors and incomplete implementations honestly.

Never:

- Make unrelated changes.
- Rewrite working code unnecessarily.
- Invent APIs, files, or dependencies.
- Add unnecessary abstractions.
- Remove features without permission.
- Claim successful tests that were not executed.
- Commit, push, publish, or deploy without permission.

## 6. Coding Standards

### TypeScript

- Use strict, meaningful types.
- Avoid `any` and unsafe type assertions.
- Avoid unnecessary type suppression.
- Define clear component prop types.
- Use descriptive variable and function names.
- Prefer type safety over temporary workarounds.
- Follow existing import conventions.

### React

- Use functional components.
- Follow the Rules of Hooks.
- Keep components focused and reusable.
- Avoid unnecessary state and effects.
- Avoid premature memoization.
- Keep render functions pure.
- Use stable keys when rendering lists.
- Maintain SSR and hydration compatibility.
- Use `useId` where unique SVG identifiers are required.

### Naming

- Components: PascalCase.
- Functions: camelCase.
- Variables: camelCase.
- Constants: follow existing conventions.
- Files: follow neighboring implementations.
- Public exports: descriptive and consistent.

Do not introduce a new naming convention without
a clear architectural reason.

## 7. Next.js Guidelines

- Follow the installed Next.js documentation.
- Prefer Server Components when appropriate.
- Use `"use client"` only when necessary.
- Keep browser-specific APIs inside client boundaries.
- Avoid unnecessary client-side JavaScript.
- Prevent hydration mismatches.
- Preserve existing routing conventions.
- Maintain metadata and SEO functionality.
- Do not introduce deprecated Next.js APIs.

The reusable sticker package must not depend on
Next.js-specific APIs unless explicitly required.

## 8. UI and Design Philosophy

AniStix must maintain a distinctive visual identity.

Design inspiration:

- Anime and manga.
- Japanese streetwear.
- Halftone textures.
- Retro internet culture.
- Y2K aesthetics.
- Editorial typography.
- Developer culture.
- Expressive sticker artwork.

Avoid:

- Generic AI-generated-looking interfaces.
- Generic SaaS dashboard aesthetics.
- Excessive gradients.
- Unnecessary glassmorphism.
- Excessive rounded containers.
- Random decorative elements.
- Unnecessary shadows and animations.
- Inconsistent spacing.
- Unrequested redesigns.

Always:

- Follow the existing design system.
- Preserve established colors and typography.
- Maintain clear visual hierarchy.
- Keep sticker artwork as the primary focus.
- Use purposeful animations.
- Maintain responsive layouts.
- Preserve the project's creative personality.

Do not redesign an entire page to solve a small
component-level issue.

## 9. Sticker Development

Existing sticker categories include:

- Ronin Warriors
- Quotes & Memes
- Dev & Coding
- Halftone Pop
- Streetwear
- Git Bot
- Badges & Props

Preserve existing category names and identifiers.

When creating a sticker:

1. Inspect similar existing stickers.
2. Follow established component conventions.
3. Use a descriptive PascalCase component name.
4. Preserve artwork quality and transparency.
5. Maintain consistent sizing behavior.
6. Export the component from the public entry point.
7. Update the website catalog where applicable.
8. Verify previews and customization.
9. Update relevant documentation.
10. Build the package.

### SVG Guidelines

- Use an appropriate `viewBox`.
- Preserve aspect ratios.
- Avoid clipped artwork.
- Avoid unnecessary SVG elements.
- Prevent duplicate SVG IDs.
- Avoid global CSS collisions.
- Support multiple instances on the same page.
- Preserve artwork details and visual quality.
- Keep SVG output lightweight where possible.

### WebP Guidelines

- Preserve transparent backgrounds.
- Maintain appropriate image quality.
- Avoid unnecessary file size increases.
- Follow existing asset import conventions.
- Preserve raw artwork exports where applicable.
- Do not claim raster assets support vector SVG export.

### Sticker Props

- Follow existing public prop conventions.
- Preserve `size` and `className` where supported.
- Avoid inconsistent sizing APIs.
- Maintain backwards compatibility.
- Keep animations configurable where supported.
- Respect reduced-motion preferences.

Never silently replace existing artwork or rename
public sticker exports.

## 10. Package Development

The `anistix` package must remain independently
usable in React applications.

Requirements:

- Maintain named exports.
- Preserve ESM compatibility.
- Generate TypeScript declarations.
- Preserve React and React DOM >=18 compatibility.
- Maintain tree-shaking compatibility.
- Avoid unnecessary runtime dependencies.
- Keep the package lightweight.
- Preserve existing asset exports.
- Maintain compatibility with workspace imports
  and published package imports.

The package declares `sideEffects: false`.

Do not introduce required global side effects without
reviewing the package configuration.

Review both `exports` and `publishConfig.exports`
when modifying public entry points.

Do not modify package versions, licensing, or
publication settings without permission.

## 11. Sticker Workbench

Preserve existing workbench functionality, including:

- Sticker discovery.
- Search functionality.
- Category filtering.
- Sticker previews.
- Paper, studio, and grid preview modes.
- Size customization.
- Animation speed controls.
- TSX code copying.
- Supported SVG exports.

When modifying the workbench:

- Ensure controls remain synchronized.
- Preserve existing interaction behavior.
- Handle empty search results.
- Handle clipboard failures.
- Handle unsupported export states.
- Generate valid and usable code snippets.
- Use actual public package exports.
- Avoid unnecessary re-renders.

Never introduce fake or non-functional controls.

## 12. Styling Guidelines

- Use existing Tailwind CSS conventions.
- Reuse existing design tokens.
- Avoid unnecessary custom CSS.
- Avoid excessive inline styles.
- Maintain consistent spacing and typography.
- Preserve existing theme behavior.
- Avoid introducing additional styling libraries.
- Prevent horizontal overflow.
- Maintain mobile and desktop responsiveness.

Add new design tokens only when existing tokens
cannot satisfy a legitimate requirement.

## 13. Animation Guidelines

Animations should enhance the experience rather than
distract from the artwork.

- Prefer transform and opacity animations.
- Avoid unnecessary layout-triggering animations.
- Maintain smooth transitions.
- Respect `prefers-reduced-motion`.
- Avoid excessive continuous animations.
- Preserve existing animation controls.
- Prevent animations from blocking interactions.
- Avoid introducing animation dependencies without
  a clear requirement.

## 14. Performance

- Avoid unnecessary dependencies.
- Avoid unnecessary client-side rendering.
- Minimize unnecessary React re-renders.
- Keep sticker assets optimized.
- Prevent layout shifts.
- Avoid oversized images.
- Use lazy loading where appropriate.
- Preserve tree-shaking.
- Avoid duplicating assets and components.
- Keep the consumer package lightweight.

Do not sacrifice artwork quality for insignificant
performance improvements.

## 15. Accessibility

- Use semantic HTML.
- Provide accessible names for interactive elements.
- Support keyboard navigation.
- Maintain visible focus states.
- Maintain appropriate color contrast.
- Provide meaningful alternative text when required.
- Avoid redundant announcements for decorative stickers.
- Respect reduced-motion preferences.
- Do not rely exclusively on color to communicate state.

Accessibility is part of implementation, not an
optional enhancement.

## 16. Dependency Management

Before adding a dependency:

1. Check whether the functionality already exists.
2. Consider native browser and React capabilities.
3. Evaluate bundle size and maintenance.
4. Check compatibility and licensing.
5. Add it only when genuinely necessary.

Do not:

- Install multiple libraries for the same purpose.
- Replace existing libraries without justification.
- Upgrade unrelated dependencies.
- Introduce unnecessary frameworks.
- Add abandoned or untrusted packages.

## 17. Security

- Never expose environment variables or credentials.
- Never commit secrets or API keys.
- Treat external SVG and HTML as untrusted.
- Avoid unsafe HTML injection.
- Validate external input where applicable.
- Do not introduce unnecessary tracking or telemetry.
- Verify third-party asset licensing.
- Avoid unauthorized copyrighted artwork.
- Do not add external services without permission.

## 18. Git Guidelines

- Preserve existing uncommitted changes.
- Keep changes focused on the requested task.
- Avoid unrelated formatting changes.
- Do not overwrite user modifications.
- Do not commit generated files unless required.
- Do not use destructive Git commands.
- Do not force push.
- Do not create commits without permission.
- Do not publish releases without permission.

Always inspect the final diff before completing
a task.

## 19. Documentation

Update documentation when changing:

- Public APIs.
- Sticker exports.
- Installation instructions.
- Component props.
- Package behavior.
- Development workflows.
- Configuration requirements.

Documentation must reflect the actual implementation.

Use concise explanations and working code examples.
Avoid outdated, hypothetical, or unsupported examples.

## 20. Testing and Verification

Run relevant checks before completing changes:

```sh
pnpm lint
pnpm exec tsc --noEmit
pnpm --filter anistix build
pnpm build
```

Inspect the repository for existing tests and execute
relevant test scripts when available.

For UI changes, verify when possible:

- Desktop layout.
- Mobile layout.
- Sticker rendering.
- Search and filtering.
- Preview functionality.
- Customization controls.
- Clipboard functionality.
- Supported export functionality.
- Accessibility.
- Animation behavior.

If a check cannot be executed, explain why.

Never fabricate verification results.

## 21. Definition of Done

A task is complete when:

- [ ] Requested functionality is implemented.
- [ ] Existing functionality remains intact.
- [ ] Code follows existing project conventions.
- [ ] Public APIs remain compatible.
- [ ] Sticker exports are correctly maintained.
- [ ] Relevant website integrations are updated.
- [ ] Responsive behavior is considered.
- [ ] Accessibility is considered.
- [ ] Performance is considered.
- [ ] Relevant checks pass or failures are reported.
- [ ] Documentation is updated when necessary.
- [ ] No unrelated changes are introduced.
- [ ] No secrets or unnecessary files are added.

## 22. Agent Communication

After completing a task, provide:

- A concise summary of changes.
- Important files modified.
- Verification commands executed.
- Errors or limitations, if any.
- Remaining work, if applicable.

Avoid excessive explanations, unnecessary praise,
and repeating the user's requirements.

Ask for clarification only when ambiguity materially
affects implementation.

## 23. Final Principles

Keep AniStix:

- Creative, not generic.
- Lightweight, not bloated.
- Expressive, not cluttered.
- Maintainable, not overengineered.
- Accessible, not restrictive.
- Developer-friendly, not complicated.
- Open-source, not unnecessarily dependent on services.

Respect the existing project identity.

Build with purpose. Preserve what works.
Improve what matters.
