import io
import json
import unittest
from http.client import IncompleteRead

from grill.api import application, make_model, public_issues


ORIGIN = 'https://nashme.sh'


class ApiTest(unittest.TestCase):
    def request(self, app, origin=ORIGIN, payload=None):
        if payload is None:
            payload = {'idea': 'Improve the map', 'turns': [], 'finish': False}
        raw = json.dumps(payload).encode()
        statuses = []
        response = app({'PATH_INFO': '/api/grill', 'REQUEST_METHOD': 'POST', 'HTTP_ORIGIN': origin,
                        'CONTENT_TYPE': 'application/json', 'CONTENT_LENGTH': str(len(raw)),
                        'wsgi.input': io.BytesIO(raw)}, lambda status, _: statuses.append(status))
        return statuses[0][:3], json.loads(b''.join(response))

    def test_blocks_foreign_origin_without_running_model(self):
        app = application(ORIGIN, lambda _: self.fail('Model called'), lambda: [])
        self.assertEqual('403', self.request(app, 'https://elsewhere.example')[0])

    def test_returns_follow_up_with_same_origin(self):
        app = application(ORIGIN, lambda _: {'question': 'Which map layer?'}, lambda: [])
        self.assertEqual(('200', {'question': 'Which map layer?', 'related': []}), self.request(app))

    def test_unavailable_model_returns_safe_error(self):
        response = self.request(application(ORIGIN, None, lambda: []))
        self.assertEqual('503', response[0])
        self.assertIn('unavailable', response[1]['error'])

    def test_model_adapter_requests_json_and_isolates_public_data(self):
        def fetch(url, *, headers, payload, **_):
            self.assertEqual('https://example.com/v1/chat/completions', url)
            self.assertEqual('Bearer sample', headers['Authorization'])
            self.assertEqual({'type': 'json_object'}, payload['response_format'])
            self.assertEqual('system', payload['messages'][0]['role'])
            self.assertEqual('Map', json.loads(payload['messages'][1]['content'])['idea'])
            return {'choices': [{'message': {'content': '{"question":"Which map?"}'}}]}
        self.assertEqual({'question': 'Which map?'}, make_model('https://example.com/v1', 'test', 'sample', fetch)({'idea': 'Map'}))

    def test_interrupted_issue_response_does_not_break_interview(self):
        def fetch(*_, **__):
            raise IncompleteRead(b'partial', 100)
        app = application(ORIGIN, lambda _: {'question': 'Which map layer?'}, public_issues(fetch))
        self.assertEqual(('200', {'question': 'Which map layer?', 'related': []}), self.request(app))

    def test_malformed_issue_fields_are_not_cached(self):
        fetch = lambda *_, **__: [{'number': 'not a number', 'title': None, 'body': [], 'state': 'open'}]
        self.assertEqual([], public_issues(fetch)())

    def test_public_issue_fetch_uses_fixed_repo_and_excludes_prs(self):
        requests = []
        def fetch(url, **_):
            requests.append(url)
            return [{'number': 1, 'title': 'Map', 'body': None, 'state': 'open'},
                    {'number': 2, 'title': 'PR', 'body': '', 'state': 'open', 'pull_request': {}}]
        load = public_issues(fetch)
        self.assertEqual([1], [issue['number'] for issue in load()])
        load()
        self.assertEqual(1, len(requests))
        self.assertIn('/repos/nashmesh/nashmesh.github.io/issues?', requests[0])
