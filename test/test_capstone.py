import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


class CapstoneVerificationTests(unittest.TestCase):
    def test_capstone_files_and_modules_exist(self):
        for rel in ["index.html", "css/styles.css", "js/store.js", "js/app.js", "README.md"]:
            self.assertTrue((ROOT / rel).exists(), f"Missing {rel}")

    def test_html_has_auth_catalog_crud_and_landmarks(self):
        html = (ROOT / "index.html").read_text(encoding="utf-8")
        for marker in ['id="login-form"', 'id="catalog-grid"', 'id="tasks-tbody"', 'id="task-dialog"', 'type="module"']:
            self.assertIn(marker, html)

    def test_js_implements_crud_and_localstorage(self):
        store_code = (ROOT / "js/store.js").read_text(encoding="utf-8")
        app_code = (ROOT / "js/app.js").read_text(encoding="utf-8")
        self.assertIn("localStorage.setItem", store_code)
        self.assertIn("data-book-id", app_code)
        self.assertIn("data-edit-id", app_code)
        self.assertIn("data-delete-id", app_code)


if __name__ == "__main__":
    unittest.main(verbosity=2)
