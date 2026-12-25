# NashMesh feature request pilot

The MkDocs page at `/suggest/` and the GitHub issue chooser offer an optional interview. Contributors review and edit an issue draft, then open GitHub to submit it themselves. The regular GitHub form works without JavaScript or a model; the page also offers a manual draft editor that preserves text if the model is offline.

## Backend

GitHub Pages cannot run this API. Route **only `/api/grill`** on the same HTTPS origin as the site to a private WSGI service; serve all other paths via the existing site. Do not expose the WSGI listener or the model directly. If your edge cannot route that path, keep this PR in draft until you have a suitable routing plan. Keep the GitHub page's external link and the MkDocs navigation in sync with rollout.

Run on Python 3.11+ from the repo root. The API uses the standard library; use a maintained WSGI server in production, e.g. after installing Gunicorn:

```sh
export GRILL_ORIGIN=https://nashme.sh
export GRILL_MODEL_BASE=https://your-model-service.example/v1
export GRILL_MODEL_NAME=your-json-mode-model
# Inject GRILL_MODEL_KEY via the service's secret store if required.
gunicorn --bind 127.0.0.1:8365 --workers 1 --threads 4 --timeout 40 grill.api:app
```

The provider must support OpenAI-compatible chat completions with JSON-object mode and `max_tokens`. Use an approved provider for request text; if using a hosted provider, publish its data-handling notice. The API stores no interview history, but the provider may log requests. Never enable body logging. Keep model credentials server-side. The API only reads the fixed repo’s recent public issues; it excludes pull requests and ranks issues locally per interview. The model sees the project brief and the conversation, not public issue text; possible duplicates are shown separately. No draft text is sent to GitHub to search for issues. When GitHub has no matching issues or is unavailable, the interview still runs. `project.md` is the editable project brief.

**Before public launch:** add edge rate limiting by client IP and an overall budget/quota at the provider; the in-process cap (20 calls/minute, 2 concurrent per worker) and exact browser Origin check are not abuse protection on their own. Test the configured model with vague and detailed requests; check that it does not invent facts, follows the 3-question limit, and stays on project scope. Verify the issue handoff while signed into GitHub without submitting test issues publicly. Pause the API route if needed; GitHub and the manual editor still work.

## Verify locally

```sh
python -m unittest discover -s grill/tests -v
mkdocs build --strict
```

`grill/tests/browser-smoke.mjs` checks the mobile flow against a local preview, using an explicitly mocked interview response. It requires Playwright with Chromium and accepts `PILOT_URL` for the preview URL. Before launch also test via the actual API configured with the chosen model.
