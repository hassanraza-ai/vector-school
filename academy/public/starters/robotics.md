# Docking experiment

Save the block as `dock.py`. Run `python3 dock.py` with Python 3.11 or later. Record the exact version. No packages or hardware are needed. Before running, predict which route wins at each slip probability and record the project’s acceptance rule.

The grid has a top row S A G and a bottom row B C D. Start at S with four actions left. G is the dock. Only east moves on the top row can slip and stay put. Off-grid commands also stay put. Every attempt consumes a turn. Pay +6 on docking, −4 on exhausting the budget elsewhere and −1 otherwise. Stop at either ending. Score by mean total reward without discounting and report docking fraction alongside it.

```python
from random import Random
from collections import defaultdict

moves = {"E": (0, 1), "S": (1, 0), "N": (-1, 0)}
start = (0, 0, 4)

def step(state, action, slip, draw):
    r, c, t = state
    assert t > 0 and (r, c) != (0, 2)
    dr, dc = moves[action]
    if r == 0 and action == "E" and draw < slip:
        dc = 0
    r = min(1, max(0, r + dr))
    c = min(2, c + dc)
    goal = (r, c) == (0, 2)
    reward = 6 if goal else (-4 if t == 1 else -1)
    return (r, c, t - 1), reward, goal or t == 1

assert step((0, 1, 1), "E", 0.5, 0.1) == ((0, 1, 0), -4, True)
assert step((0, 1, 1), "E", 0.5, 0.8) == ((0, 2, 0), 6, True)

def train(seed):
    rng = Random(seed)
    q = defaultdict(float)
    visited = set()
    for episode in range(3000):
        s = start
        while True:
            visited.add(s)
            a = (rng.choice(list(moves)) if rng.random() < 0.2
                 else max(moves, key=lambda b: q[s, b]))
            nxt, reward, done = step(s, a, 0, rng.random())
            target = reward if done else reward + max(q[nxt, b] for b in moves)
            q[s, a] += 0.25 * (target - q[s, a])
            if done:
                break
            s = nxt
    table = dict(q)
    def greedy(s):
        return max(moves, key=lambda a: table.get((s, a), 0))
    return greedy, frozenset(visited)

def detour(state):
    r, c, t = state
    return "S" if r == 0 else ("E" if c < 2 else "N")

def run(policy, slip, seed):
    rng = Random(seed)
    state, total, route = start, 0, ""
    while True:
        action = policy(state)
        route += action
        state, reward, done = step(state, action, slip, rng.random())
        total += reward
        if done:
            return total, reward == 6, route

for training_seed in (3, 7, 11):
    greedy, training_states = train(training_seed)
    for slip in (0, 0.5):
        for name, policy in (("learned", greedy), ("fixed", detour)):
            rows = [run(policy, slip, i) for i in range(1000, 1100)]
            print(training_seed, slip, name, sum(x[0] for x in rows) / len(rows),
                  sum(x[1] for x in rows), len(rows))
            print("first miss", next(((1000+i, x) for i, x in enumerate(rows)
                                      if not x[1]), None))
```

## Audit tasks

1. Add assertions for a boundary and an early arrival. Check why the proposed sequence SENN would miss the dock. Work out the actual detour and its score before reading the output.
2. Log the first nonterminal update with a nonzero successor value and one terminal update. Save state, action, old value, reward, successor values where applicable, target and new value.
3. For each table and surface, subtract the fixed return from the learned return per seed. Count positive, zero and negative differences. Reconcile their sum in reward units divided by 100 with the difference of reported means.
4. Replay a miss with the same seed. Print each draw and state. Check the first divergence from a dry replay. If all commands on top fail, the episode must score −7. Check each pre-command state against `training_states`. A slipped move can reach a state already seen through a blocked command during dry exploration. Explain how the tie rule would handle a completely unseen state.

Do not pool repeated baseline rows as independent observations. A repeat with identical seeds verifies reproducibility. To investigate another setting after seeing the scores, label it exploratory and reserve new evaluation seeds.
