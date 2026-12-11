"""Starter tests for the input contract. Add cases for your capstone."""
import unittest

from inspection_service import prediction_input


class PredictionInputTests(unittest.TestCase):
    def test_valid_request_preserves_observations(self):
        observations = {"machine": "A", "temperature_c": 53, "vibration_mm_s": 2.4}
        self.assertEqual(prediction_input(observations), observations)

    def test_missing_observation_has_a_clear_error(self):
        missing_vibration = {"machine": "A", "temperature_c": 53}
        with self.assertRaisesRegex(ValueError, "vibration_mm_s"):
            prediction_input(missing_vibration)

    def test_measurement_outside_the_contract_has_a_clear_error(self):
        negative_vibration = {"machine": "A", "temperature_c": 53, "vibration_mm_s": -1}
        with self.assertRaisesRegex(ValueError, "vibration_mm_s must be a number"):
            prediction_input(negative_vibration)
