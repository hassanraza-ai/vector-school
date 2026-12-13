"""Clean a small set of synthetic inspection readings."""
from io import StringIO

import numpy as np
import pandas as pd


SAMPLE = """reading_id,device,vibration
A01,A, 1.3
A02,A,NA
A03,A, 1.9
A03,A, 1.9
B01,B, -0.2
B02,B, 2.4
"""


def prepare(csv_text: str) -> tuple[pd.DataFrame, int]:
    table = pd.read_csv(StringIO(csv_text), dtype="string")
    table["vibration"] = pd.to_numeric(table["vibration"].str.strip(), errors="coerce")
    values = table["vibration"].to_numpy(dtype=float, na_value=np.nan)
    valid = np.isfinite(values) & (values >= 0)
    output = table.loc[valid].drop_duplicates()
    return output, len(table) - len(output)


if __name__ == "__main__":
    cleaned, removed = prepare(SAMPLE)
    print(", ".join(cleaned["reading_id"]))
    print(f"Removed rows: {removed}")
