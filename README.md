# dap-acceptance

Disposable sample product (an invoice tracker) used to prove that the dev-automation-pipeline can work a second
project next to Bora Rodar: idea → spec → card → PR → CI → QA, on this repository's own board.

- `apps/api`: Fastify API with in-memory invoices (`npm test --workspace apps/api`).
- `apps/web`: static site published to GitHub Pages, with a **demo** sign-in (any e-mail, password of 4+ characters).
- `tests/e2e`: Playwright tests run by the pipeline's QA against the published site (`BASE_URL`).
- `specs/`: specs the pipeline writes for each card.

Nothing here is a real product, and no secret belongs in this repository. Delete it when the acceptance test is done.
