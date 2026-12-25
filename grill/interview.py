import re
from pathlib import Path
from typing import Any

PROJECT = (Path(__file__).with_name('project.md')).read_text()
REPO = 'nashmesh/nashmesh.github.io'
MAX_TURNS = 3
FIELDS = {'title': 100, 'problem': 430, 'audience': 220, 'workaround': 300, 'success': 430}
STOP = set('please would could should the this that with from what your make want need improve about have like some there how for and can not was are'.split())


def words(text):
    return set(re.findall(r'[a-z0-9]{3,}', text.lower())) - STOP


def relevant(idea, turns, issues):
    terms = words(' '.join([idea, *(turn['answer'] for turn in turns)]))
    scored = []
    for issue in issues:
        title = issue['title'][:200]
        body = issue['body'][:900]
        score = 3 * len(words(title) & terms) + len(words(body) & terms)
        if score:
            scored.append((score, dict(number=issue['number'], title=title, state=issue['state'])))
    return [issue for _, issue in sorted(scored, key=lambda pair: -pair[0])[:3]]


def text(value, limit, required=True):
    if not isinstance(value, str) or len(value) > limit or (required and not value.strip()):
        raise ValueError('Invalid text')
    return value.strip()


def run(payload, model, issues):
    if not isinstance(payload, dict):
        raise ValueError('Invalid request')
    idea = text(payload.get('idea'), 1000)
    turns = payload.get('turns')
    finish = payload.get('finish')
    if type(finish) is not bool or not isinstance(turns, list) or len(turns) > MAX_TURNS:
        raise ValueError('Invalid interview')
    if any(not isinstance(turn, dict) for turn in turns):
        raise ValueError('Invalid interview turn')
    turns = [{'question': text(turn.get('question'), 240), 'answer': text(turn.get('answer'), 600, False)} for turn in turns]
    finish = finish or len(turns) == MAX_TURNS
    result = model(dict(project=PROJECT, idea=idea, turns=turns, finish=finish))
    if not isinstance(result, dict):
        raise RuntimeError('Invalid model response')
    try:
        response: dict[str, Any] = {'related': relevant(idea, turns, issues)}
        if not finish:
            response['question'] = text(result.get('question'), 240)
            if response['question'].casefold() in {turn['question'].casefold() for turn in turns}:
                raise ValueError('Repeated question')
        else:
            draft = result.get('draft')
            if not isinstance(draft, dict):
                raise ValueError('Missing draft')
            response['draft'] = {field: text(draft.get(field), limit, field == 'title') for field, limit in FIELDS.items()}
        return response
    except ValueError as error:
        raise RuntimeError('Invalid model response') from error
