# Suggest a NashMesh improvement

Have an idea for the NashMesh site, guides, or map? Answer up to three AI follow-ups and review a draft before you post it on GitHub.

<div id="grill" class="grill" hidden>
  <p class="grill-note">If you use the interview, your answers are sent to the AI service. Leave out private information, exact home locations, radio identifiers, and credentials. Nothing is posted to GitHub until you submit it there.</p>
  <p id="grill-status" role="status" aria-live="polite"></p>
  <form id="grill-intake">
    <label id="grill-prompt" for="grill-answer">What would you like NashMesh to change?</label>
    <textarea id="grill-answer" rows="5" maxlength="1000" required></textarea>
    <div class="grill-actions">
      <button type="submit" id="grill-next">Start interview</button>
      <button type="button" id="grill-skip" hidden>Skip question</button>
      <button type="button" id="grill-finish" hidden>Draft now</button>
      <button type="button" id="grill-manual">Write my own draft</button>
    </div>
  </form>
  <section id="grill-related" aria-label="Possibly related GitHub issues" hidden>
    <p>Possibly related. If an issue already covers your idea, consider adding context there.</p>
    <ul></ul>
  </section>
  <section id="grill-review" aria-labelledby="grill-review-title" hidden>
    <h2 id="grill-review-title">Review your GitHub draft</h2>
    <p>Review for accuracy and remove private information. Opening a prefilled draft sends its title and description to GitHub in the link; it doesn’t publish the issue.</p>
    <label for="grill-title">Issue title</label>
    <input id="grill-title" maxlength="100" type="text">
    <label for="grill-body">Issue description (Markdown)</label>
    <textarea id="grill-body" rows="13" maxlength="3200"></textarea>
    <div class="grill-actions">
      <a id="grill-github" rel="noreferrer" referrerpolicy="no-referrer">Open draft on GitHub</a>
      <button type="button" id="grill-restart">Start over</button>
    </div>
    <p id="grill-copy-tip" hidden>This draft is too long for a prefilled link. Copy the title and description, then paste them into GitHub.</p>
  </section>
</div>

[Skip the interview and open GitHub’s normal issue form](https://github.com/nashmesh/nashmesh.github.io/issues/new/choose).

<link rel="stylesheet" href="../static/styles/grill.css">
<script defer src="../static/js/grill.js"></script>
