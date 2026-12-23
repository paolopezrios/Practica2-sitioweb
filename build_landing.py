import os
from pathlib import Path

html = Path("templates/index.html").read_text(encoding="utf-8")
html = html.replace("__SUPABASE_URL__", os.environ["SUPABASE_URL"])
html = html.replace("__SUPABASE_PUBLIC_KEY__",
                    os.environ["SUPABASE_PUBLIC_KEY"])
Path("docs").mkdir(exist_ok=True)
Path("docs/index.html").write_text(html, encoding="utf-8")