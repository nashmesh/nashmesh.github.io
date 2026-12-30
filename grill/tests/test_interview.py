import unittest
from grill import interview


class InterviewTest(unittest.TestCase):
    def test_ai_receives_project_but_public_issues_are_matched_separately(self):
        def model(context):
            self.assertIn('NashMesh', context['project'])
            self.assertNotIn('issues', context, 'Public issue text cannot influence model questions or drafts')
            self.assertEqual('Please improve coverage maps', context['idea'])
            return {'question': 'What should the coverage map show that it does not show now?', 'related': [17, 99]}

        result = interview.run({'idea': 'Please improve coverage maps', 'turns': [], 'finish': False}, model, [
            {'number': 17, 'title': 'Coverage map layers', 'body': '', 'state': 'open'},
            {'number': 24, 'title': 'Fix a typo', 'body': '', 'state': 'closed'},
        ])
        self.assertIn('coverage map', result['question'])
        self.assertEqual([17], [issue['number'] for issue in result['related']])

    def test_at_three_turns_model_must_return_a_draft(self):
        turns = [{'question': f'Question {i}?', 'answer': ''} for i in range(3)]
        with self.assertRaises(RuntimeError):
            interview.run({'idea': 'Improve the map', 'turns': turns, 'finish': False},
                          lambda context: {'question': 'One more?'}, [])
        def model(context):
            self.assertTrue(context['finish'])
            self.assertEqual('', context['turns'][0]['answer'])
            return {'draft': {'title': 'Map', 'problem': '', 'audience': '', 'workaround': '', 'success': ''}}
        self.assertEqual('Map', interview.run({'idea': 'Improve the map', 'turns': turns, 'finish': False}, model, [])['draft']['title'])

    def test_does_not_accept_a_draft_when_a_question_was_requested(self):
        with self.assertRaises(RuntimeError):
            interview.run({'idea': 'Map', 'turns': [], 'finish': False},
                          lambda _: {'draft': {'title': 'Map', 'problem': '', 'audience': '', 'workaround': '', 'success': ''}}, [])

    def test_rejects_excess_turns_before_calling_model(self):
        with self.assertRaises(ValueError):
            interview.run({'idea': 'Map', 'turns': [{}] * 4, 'finish': False},
                          lambda _: self.fail('Model called with invalid input'), [])
