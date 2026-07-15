# Storybook + Ark UI focus repro

This reproduces an `Illegal invocation` error in Storybook browser tests when
an Ark UI component initializes Zag's focus-visible manager.

## Branches

- `working`: the closest known-good versions: Storybook 10.4.6 and Vitest 4.1.9.
- `broken`: upgrades only `storybook`, `@storybook/addon-vitest`, and
  `@storybook/react-vite` to 10.5.0; it reproduces the failure.

Both branches use Ark UI 5.37.2, React 19.2.7, and Playwright 1.61.1.

## Run

```sh
npm ci
npx playwright install --with-deps chromium
npm test
```

The `working` branch passes. On `broken`, the `Switch` story assertion passes,
but Vitest reports an unhandled `TypeError: Illegal invocation` with this
chain:

```text
HTMLElement.get [as focus] storybook/dist/csf/index.js
setupGlobalFocusEvents @zag-js/focus-visible/dist/index.mjs
trackFocusVisible @zag-js/switch/dist/switch.machine.mjs
```

The story also asserts that `HTMLElement.prototype.focus` remains a native
method. That assertion makes the GitHub Actions job fail on `broken` rather
than merely logging Vitest's unhandled error.

## Why this happens

Storybook's test preview replaces `HTMLElement.prototype.focus` with an
accessor for focus instrumentation. Zag reads `HTMLElement.prototype.focus` to
wrap it. Reading the accessor with the prototype as its receiver calls
`ownerDocument` on a non-element and throws `Illegal invocation`.

There is deliberately no workaround in this repository. The GitHub Actions
workflow runs the same command and should pass on `working` and fail on
`broken`.
