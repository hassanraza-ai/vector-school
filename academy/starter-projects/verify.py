"""Check the starter files without running their code or uploading anything."""
import json
from pathlib import Path


def verify(root):
    starter = root / "starter"
    for filename in ("LICENSE", "CHALLENGE.md", "SOLUTION.md", "SCORING.md", "starter/README.md"):
        if not (root / filename).read_text(encoding="utf-8").strip():
            raise ValueError(f"Missing text in {filename}")
    count = 0
    for file in sorted(starter.iterdir()):
        if file.suffix == ".py":
            compile(file.read_bytes(), file.name, "exec")
            count += 1
        if file.suffix == ".ipynb":
            notebook = json.loads(file.read_text(encoding="utf-8"))
            for cell in notebook["cells"]:
                if cell["cell_type"] == "code":
                    compile("".join(cell["source"]), file.name, "exec")
                    count += 1
    print(f"Portfolio structure verified. Checked syntax in {count} Python scripts or cells.")
    print("Run the starter instructions to check its results. This check does not grade the work.")


if __name__ == "__main__":
    verify(Path(__file__).resolve().parent)
