# Angular Storybook Example

A cart page built with Angular 22 and Storybook 11. It shows how to write stories in CSF 4 for components that use signal APIs, and how to run the same stories as interaction, accessibility and screenshot tests with Vitest.

## Getting started

```bash
npm install
npx playwright install chromium   # the browser that runs the story tests

npm start                # the app, http://localhost:4200/
npm run storybook        # Storybook, http://localhost:6006/
npm run test:storybook   # stories as interaction and accessibility tests
npm run test:vrt         # stories as screenshot tests
npm test                 # the app's unit test, in watch mode
```

## Tour

Each step is one commit. Read them in this order.

| Commit                                       | What to read                                                                                                                                |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Create the app with `ng new`                 | The starting point.                                                                                                                         |
| Set up Storybook with `npm create storybook` | `.storybook/`, `vitest.config.ts`. Generated files, not edited.                                                                             |
| `Button`                                     | `src/app/button/`. `preview.meta()` and `meta.story()`, args for `input()`, a spy for `output()`, and `.extend()` to derive a story.        |
| `Quantity`                                   | `src/app/quantity/`. A component with `model()`. `play` brings a story to a state, and `.test()` checks a behavior.                         |
| Accessibility                                | `.storybook/preview.ts`. `a11y: { test: 'error' }` makes the story tests fail on a violation.                                               |
| `ProductCard`                                | `src/app/product-card/`. `render` with a template, for a component that projects content.                                                   |
| `Cart`                                       | `src/app/cart/`. A page that loads its data with `httpResource`. Each story sets its own response with MSW: filled, loading, empty, failed. |
| Screenshot tests                             | The `vrt` project in `vitest.config.ts`, and `.storybook/vrt.setup.ts`.                                                                     |

## Screenshot tests

`npm run test:vrt` renders every story tagged `vrt` in Chromium and compares it with the image in the `__screenshots__` directory next to the story file. Cases added with `.test()` are skipped.

- **Update the baselines** after an intended change with `npm run test:vrt -- --update`, and review the images in the diff before you commit them.
- **A story without a baseline** fails on its first run. That run writes the image, and the next run compares with it.
- **Baselines belong to one platform.** File names end with the browser and the OS, such as `-chromium-darwin.png`, because fonts render differently on each OS. The images in this repository were taken on macOS. On another OS, the first run writes a new set.
- **Small color changes can pass.** With the default threshold, changing `--accent` from `#0b57d0` to `#1a62d6` is not detected, while one more pixel of button padding is.

## Notes

- `msw` stays on version 2, the range that `msw-storybook-addon` supports.
- `mockServiceWorker.js` is in `.storybook/public/`, not in `public/`, so the app's build does not include it.
- The cart's Docs page renders each story in an iframe. Stories on one page share their MSW handlers, so inline stories would all show the same response.
- If a Docs page turns blank after you ran the tests next to a running Storybook, restart Storybook. Both use the same cache of prebundled dependencies.
