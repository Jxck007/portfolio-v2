import unittest
from normalize import normalize

class TestNormalize(unittest.TestCase):
    def test_whitespace(self):
        self.assertEqual(normalize("  Hello   WORLD  "), "hello world")
    def test_empty(self):
        self.assertEqual(normalize("  "), "")
