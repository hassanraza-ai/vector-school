"""Replay fictional monitoring windows with an explicit review rule."""


def recommend(missing: int, received: int, known_errors: int, error_limit: int, missing_limit: float = 0.1) -> str:
    if received <= 0 or not 0 <= missing <= received or not 0 <= known_errors <= received:
        return "Investigate invalid monitoring data"
    if known_errors > error_limit:
        return "Pause automation and return to manual inspection"
    if missing / received > missing_limit:
        return "Investigate increased missing measurements"
    return "Continue monitoring"


if __name__ == "__main__":
    for event, inputs in [
        ("Baseline window", (1, 60, 1, 3)),
        ("Missing readings", (9, 60, 1, 3)),
        ("Confirmed incident", (9, 60, 5, 3)),
    ]:
        print(f"{event}: {recommend(*inputs)}")
