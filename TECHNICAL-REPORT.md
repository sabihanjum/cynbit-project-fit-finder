# Cynbit Project Fit Finder — Technical Report

## Summary

This prototype adds a guided service-discovery experience for visitors who know they have a business challenge but are unsure which Cynbit capability to explore first. It recommends a relevant service area, suggests a sensible next conversation based on project stage, and produces a project brief visitors can copy or send by email.

## Problem statement

Cynbit's public Services page presents a wide range of AI automation, custom software, cloud, and digital marketing capabilities. A visitor must interpret those categories and decide which one applies to their situation before using a general discovery call to action. That creates avoidable decision effort at the point where a prospective client is trying to understand how to begin.

From a developer perspective, the finder is a focused, self-contained interaction: it does not need a backend, a third-party form service, or personal data collection to deliver useful guidance. It also avoids inventing service pricing, delivery commitments, or claims about project outcomes.

## Proposed improvement

The Project Fit Finder uses a three-step flow:

1. Select the desired outcome: automate work, build/improve a product, scale systems, or grow digital reach.
2. Select the project stage: exploring, planning, or ready to build/scale.
3. Optionally add brief context.

The result includes a primary and related service, an explanation of the recommended starting point, and a generated brief. Visitors can copy the brief or open a prefilled email to Cynbit's published opportunities address. The flow includes back/restart controls, required-choice validation, a character count, keyboard focus handling, and responsive layouts.

## Technical stack

- Semantic HTML for accessible structure and native radio-group behavior.
- Plain JavaScript for the wizard, service mapping, brief generation, clipboard action, and `mailto:` handoff.
- CSS for responsive layout, focus indicators, reduced-motion support, and visual styling aligned with the live site's light background and teal accent.
- No framework, external API, analytics, server, or runtime dependency.

## Implementation

- `index.html` contains the standalone prototype and links back to Cynbit's public Services and Contact pages.
- `styles.css` provides the responsive UI and interaction states.
- `app.js` implements the guided flow and maps each answer to a recommendation.

The existing source repository was not available in the provided project folder, so this is a deployable standalone prototype rather than a modification to Cynbit's production code. Google Fonts are an optional visual enhancement; the page falls back to system sans-serif fonts if they cannot load.

## Results and validation

The prototype is designed to reduce the effort required to identify a relevant service and turn an initially vague need into a concise, shareable first-contact brief. All recommendations are explanatory starting points, not automated quotes or commitments. The flow runs entirely in the browser, and user-entered context is only included in the generated brief and the visitor-initiated email link.

## Run and deploy

Open `index.html` locally, or publish the folder as a static site using a host such as GitHub Pages, Netlify, or Vercel. No build step or environment variables are required. The source folder should be published at the static-site root so `styles.css` and `app.js` resolve next to `index.html`.

The requester will handle hosting and provide the live deployment URL separately.

## Suggested follow-up measures

After deployment, compare completion of the finder and clicks on the email handoff with the existing service-page discovery CTA. A production integration could add a link from the current Services page and use consent-aware, privacy-reviewed analytics to assess whether the guided path improves qualified enquiries.
