"""Fictional local example; not a GitHub or cloud provisioning service."""
from pathlib import Path
import sqlite3
from tempfile import TemporaryDirectory

def database(root, pr):
    return root / f"pr-{pr}.sqlite3"

def seed(root, pr):
    with sqlite3.connect(database(root, pr)) as db:
        db.execute("CREATE TABLE IF NOT EXISTS items (id INTEGER PRIMARY KEY, label TEXT)")
        db.execute("INSERT OR IGNORE INTO items VALUES (1, 'Sample apple')")

def label(root, pr):
    with sqlite3.connect(f"{database(root, pr).as_uri()}?mode=ro", uri=True) as db:
        return db.execute("SELECT label FROM items WHERE id=1").fetchone()[0]

def cleanup(root, pr, *, is_closed, delete):
    if is_closed(pr):
        delete(database(root, pr))

def remove(path):
    path.unlink(missing_ok=True)

def first_delete_fails(_path):
    raise OSError("simulated transient deletion failure")

def require(condition, message):
    if not condition:
        raise AssertionError(message)
    print(f"PASS: {message}")

def main():
    with TemporaryDirectory() as work:
        root = Path(work)
        for pr in (101, 102):
            seed(root, pr)
        with sqlite3.connect(database(root, 101)) as db:
            db.execute("UPDATE items SET label='Sample pear' WHERE id=1")
        require(label(root, 102) == "Sample apple", "writing PR 101 did not change PR 102")
        seed(root, 101)
        require(len(list(root.glob("*.sqlite3"))) == 2 and label(root, 101) == "Sample pear",
                "reseeding PR 101 did not duplicate or overwrite its database")
        closed = {101}
        try:
            cleanup(root, 101, is_closed=closed.__contains__, delete=first_delete_fails)
        except OSError:
            require(database(root, 101).exists(), "simulated cleanup failure retained the database for retry")
        else:
            raise AssertionError("failure injection did not run")
        closed.remove(101)
        cleanup(root, 101, is_closed=closed.__contains__, delete=remove)
        require(database(root, 101).exists(), "cleanup rechecked status and skipped a reopened PR")
        closed.add(101)
        for _ in range(2):
            cleanup(root, 101, is_closed=closed.__contains__, delete=remove)
        require(not database(root, 101).exists() and label(root, 102) == "Sample apple",
                "cleanup retry and repeated cleanup removed only the closed PR database")

if __name__ == "__main__":
    main()
