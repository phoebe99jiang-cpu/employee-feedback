# Echo · Employee feedback

**[Open the live demo](https://phoebe99jiang-cpu.github.io/employee-feedback/)** · [Try a feedback review](https://phoebe99jiang-cpu.github.io/employee-feedback/#/item/119994) · [Explore analytics](https://phoebe99jiang-cpu.github.io/employee-feedback/#/analytics)

Echo is a desktop employee feedback demo built with Vue 3, JavaScript, Vue Router, Pinia, Element Plus, ECharts and Vite. It supports English and Simplified Chinese. Campus names, profiles, feedback, activity and guides are fictional.

![Home feed and employee resources](docs/home.png)

[View the analytics dashboard](docs/analytics.png)

## Explore the demo

- Open the live demo in a desktop browser. No sign-in is required. Use the globe to switch languages. The three example guides are in English.
- Scroll the home feed, save a post, return from its details, then filter the board or jump to a page. The feed renders at most 24 cards at once.
- Open My space → My feedback. Try **Add water refill stations on level four**, confirm receipt, and rate the response. A one- or two-star rating needs a written reason. The count in Analytics updates.
- Try **Better lighting at shared desks** to edit a pending submission. New submissions remain pending in the employee-only demo.
- Post a comment, reply to another comment or follow a category in My space → Subscriptions. The bell opens sample notifications that link directly to a response, a rating or a comment.
- Use the profile menu → Reset demo to restore all five sample states. Confirming the reset removes changes and demo files stored by Echo in this browser.
- Add a sample image or PDF to a draft and reload. The preview stores the files locally. Use fictitious data.

## Development

Use Node 22.12+ and npm. From the project directory run

```sh
npm ci
npm run dev
npm test
npm run build
npm run preview
```

After building, run `npm run test:navigation` with Chrome installed to check the editor's Back button, native browser history, cancellation, draft protection and anonymous posting.

The build produces a self-contained `dist/index.html` with embedded fonts, illustration, scripts and PDF guides. Hash routing works on static hosting. For predictable storage during development use one browser profile and one localhost origin. File URLs and hosted URLs have separate storage. Opening multiple tabs and editing them independently can overwrite changes.

## Implementation

- `src/data.js` seeds 120,000 deterministic records from topic templates, IDs and relative timestamps. It also defines rating rules and filters.
- `src/store.js` provides the Pinia store and an asynchronous local query adapter. A nonreactive array holds the base records. Edits, new posts, withdrawals, user actions, preferences and the current draft are persisted separately. A missing override reads the original record. A null override represents withdrawal.
- `src/views/Home.vue` uses scroll throttling, incremental fetching, a fixed-height render window and route caching. `Board.vue` exposes page numbers, search, date filters, request cancellation and sorting.
- `src/views/Analytics.vue` groups records by submission month and campus. All ratings are weighted equally. The response rate counts replied, awaiting rating and rated records. Campus rank compares mean ratings to three decimals within the selected dates.
- See the [component guide](docs/components.md) for reusable form, search, table and chart examples.

## Scope and attribution

This is a portfolio implementation based on employee-facing workflows, built with AI coding assistance. It combines ideas from multiple enterprise applications. It contains no internal system source code or records.

The simulated API filters and sorts in browser memory. Only a page of results reaches each list view. This is a UI demonstration, not a production benchmark. Upload progress is simulated while the file is saved to IndexedDB. Anonymity controls presentation and clears the contact field. Real deployments require server-side permissions, identity isolation, file validation, a persistent query service, and a notification provider. No accounts, server uploads, admin console or external messaging are connected.

See [third-party notices](THIRD_PARTY_NOTICES.txt).
