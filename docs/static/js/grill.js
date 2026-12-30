(() => {
  const byId = name => document.getElementById(`grill${name ? `-${name}` : ''}`);
  const root = byId('');
  if (!root) return;
  const site = 'https://github.com/nashmesh/nashmesh.github.io';
  const intake = byId('intake'), answer = byId('answer'), prompt = byId('prompt');
  const next = byId('next'), skip = byId('skip'), finish = byId('finish'), manual = byId('manual');
  const review = byId('review'), title = byId('title'), body = byId('body'), link = byId('github');
  const related = byId('related'), status = byId('status'), long = byId('copy-tip');
  const initial = prompt.textContent;
  const controls = [answer, next, skip, finish, manual];
  let idea = '', turns = [], question = '', busy = false;

  function syncDraft() {
    const draftTitle = title.value.trim();
    if (!draftTitle || !body.value.trim()) {
      link.removeAttribute('href');
      link.hidden = true;
      long.hidden = true;
      return;
    }
    const url = new URL(`${site}/issues/new`);
    url.search = new URLSearchParams({title: draftTitle, body: body.value.trim()});
    long.hidden = url.href.length <= 7500;
    link.href = long.hidden ? url.href : `${site}/issues/new`;
    link.textContent = long.hidden ? 'Open draft on GitHub' : 'Open GitHub without prefill';
    link.hidden = false;
  }

  function showDraft(draft = {}) {
    const headings = [['Problem', draft.problem], ['Who is affected', draft.audience],
      ['Current workaround', draft.workaround], ['What success looks like', draft.success]];
    title.value = draft.title || '';
    body.value = headings.map(([label, text]) => `## ${label}\n${text || ''}`).join('\n\n');
    intake.hidden = true;
    review.hidden = false;
    syncDraft();
    title.focus();
  }

  function suggest(issues) {
    const list = related.querySelector('ul');
    list.replaceChildren();
    for (const issue of issues) {
      if (!Number.isSafeInteger(issue.number) || issue.number < 1) continue;
      const item = document.createElement('li'), anchor = document.createElement('a');
      anchor.href = `${site}/issues/${issue.number}`;
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      anchor.textContent = `#${issue.number} · ${issue.title} (${issue.state})`;
      item.append(anchor);
      list.append(item);
    }
    related.hidden = !list.childElementCount;
  }

  async function advance(mode) {
    if (busy) return;
    const value = answer.value.trim();
    if ((!question || mode === 'answer') && !value) {
      status.textContent = 'Write a short answer or use Skip question.';
      answer.focus();
      return;
    }
    const submittedIdea = question ? idea : value;
    const submittedTurns = question && (mode !== 'finish' || value)
      ? [...turns, {question, answer: mode === 'skip' ? '' : value}] : turns;
    busy = true;
    controls.forEach(control => { control.disabled = true; });
    status.textContent = 'Waiting for the interview…';
    let focus = answer;
    try {
      const response = await fetch('/api/grill', {method: 'POST', credentials: 'omit',
        headers: {'Content-Type': 'application/json'}, signal: AbortSignal.timeout(32000),
        body: JSON.stringify({idea: submittedIdea, turns: submittedTurns, finish: mode === 'finish'})});
      if (!response.ok) throw new Error('Interview unavailable');
      const data = await response.json();
      if (!data.draft && !data.question) throw new Error('Invalid interview');
      idea = submittedIdea;
      turns = submittedTurns;
      suggest(data.related || []);
      if (data.draft) {
        status.textContent = 'Draft ready to review.';
        showDraft(data.draft);
        focus = title;
      } else {
        question = data.question;
        prompt.textContent = question;
        answer.value = '';
        answer.maxLength = 600;
        next.textContent = 'Continue';
        finish.hidden = skip.hidden = false;
        status.textContent = `Follow-up ${turns.length + 1} of up to 3`;
      }
    } catch {
      status.textContent = 'The AI interview is unavailable. Try again or write your own draft. Your text is still here.';
    } finally {
      controls.forEach(control => { control.disabled = false; });
      busy = false;
      focus.focus();
    }
  }

  intake.addEventListener('submit', event => { event.preventDefault(); advance('answer'); });
  skip.addEventListener('click', () => advance('skip'));
  finish.addEventListener('click', () => advance('finish'));
  manual.addEventListener('click', () => {
    const details = question ? [idea, ...turns.map(turn => turn.answer), answer.value.trim()] : [answer.value.trim()];
    status.textContent = '';
    showDraft({problem: details.filter(Boolean).join('\n\n')});
  });
  title.addEventListener('input', syncDraft);
  body.addEventListener('input', syncDraft);
  byId('restart').addEventListener('click', () => {
    idea = question = '';
    turns = [];
    title.value = body.value = answer.value = '';
    answer.maxLength = 1000;
    prompt.textContent = initial;
    next.textContent = 'Start interview';
    review.hidden = skip.hidden = finish.hidden = true;
    intake.hidden = false;
    suggest([]);
    status.textContent = '';
    answer.focus();
  });
  root.hidden = false;
})();
