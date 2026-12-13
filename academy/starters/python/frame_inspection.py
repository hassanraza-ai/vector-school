"""Compare a simple baseline against the cost of two inspection errors."""


def report(actual: list[int], flagged: list[int]) -> tuple[int, int, int, int]:
    counts = dict(tp=0, fp=0, tn=0, fn=0)
    for target, prediction in zip(actual, flagged, strict=True):
        if target:
            counts["tp" if prediction else "fn"] += 1
        else:
            counts["fp" if prediction else "tn"] += 1
    return counts["tp"], counts["fp"], counts["tn"], counts["fn"]


def compare_policies(miss_cost: int, alert_cost: int):
    actual = [1, 0, 1, 0, 0, 0, 0, 0]
    for label, flagged in [
        ("Never flag", [0] * len(actual)),
        ("Rule", [1, 0, 1, 1, 0, 0, 0, 0]),
    ]:
        tp, fp, tn, fn = report(actual, flagged)
        recall = tp / (tp + fn) if tp + fn else 0
        accuracy = (tp + tn) / len(actual)
        cost = alert_cost * fp + miss_cost * fn
        print(f"{label}: accuracy={accuracy:.3f}, recall={recall:.2f}, cost={cost}")


if __name__ == "__main__":
    compare_policies(miss_cost=4, alert_cost=1)
