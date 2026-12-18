from unittest import TestCase

from pydantic import ValidationError

from app.config import Settings


class SettingsTests(TestCase):
    def test_empty_client_id_enables_demo_mode(self):
        self.assertFalse(Settings(entra_client_id="").auth_enabled)

    def test_invalid_client_id_stops_startup(self):
        with self.assertRaises(ValidationError):
            Settings(entra_client_id="invalid")
