"""Tests for candidate schedule learning."""

import unittest

from custom_components.casper_presence.learning import Interval, propose_intervals


class LearningTests(unittest.TestCase):
    def test_similar_intervals_form_one_candidate_with_observed_frequency(self):
        days = [
            [Interval(330, 450)],
            [Interval(350, 440)],
            [],
            [Interval(340, 460)],
        ]
        (candidate,) = propose_intervals(days)
        self.assertEqual((candidate.start, candidate.end), (340, 460))
        self.assertEqual((candidate.observed_days, candidate.total_days), (3, 4))
        self.assertEqual(candidate.probability, 0.75)

    def test_separate_daily_events_cannot_count_as_multiple_days(self):
        candidates = propose_intervals(
            [[Interval(300, 310), Interval(320, 330)], [Interval(305, 315)]]
        )
        self.assertEqual(len(candidates), 2)
        self.assertEqual([item.observed_days for item in candidates], [2, 1])
        self.assertEqual([item.probability for item in candidates], [1.0, 0.5])

    def test_cross_midnight_interval_and_exact_matching(self):
        (candidate,) = propose_intervals(
            [[Interval(1430, 1460)], [Interval(1430, 1470)]],
            matching_window_minutes=0,
        )
        self.assertEqual((candidate.start, candidate.end), (1430, 1465))

    def test_empty_history_and_invalid_intervals(self):
        self.assertEqual(propose_intervals([]), [])
        self.assertEqual(propose_intervals([[], []]), [])
        with self.assertRaises(ValueError):
            Interval(1440, 1450)
        with self.assertRaises(ValueError):
            Interval(10, 10)
        with self.assertRaises(ValueError):
            propose_intervals([[Interval(10, 30), Interval(20, 40)]])
        with self.assertRaises(ValueError):
            propose_intervals([], matching_window_minutes=-1)
