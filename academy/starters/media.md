# Beacon studio

Work in a fresh folder for each run. Save this original procedural renderer as beacon.py and run python3 beacon.py with Python 3.10 or newer. It writes an HTML contact sheet in playback order and a mono WAV per take. Open each sheet locally and play the corresponding sound at a comfortable volume. Each cell represents 100 ms. The sheets describe a one-second video loop without requiring a codec. No model weights, network or reference media are used.

The fictional studio authorizes these shapes, synthesized tones and script for the classroom demonstration. A proposed third variant uses a borrowed wind recording marked “internal rehearsal only”. It is deliberately absent. The intended audience is a visiting class outside the studio. Keep all work local.

```python
from pathlib import Path
from hashlib import sha256
import struct, wave, random, sys

print(sys.version)
seed = 17
for name, delay in [('amber', 2), ('jade', 0)]:
    rng = random.Random(seed)
    # One noisy scalar controls the vertical position of every square.
    noise = rng.uniform(-1, 1)
    observed = .8 * 20 + .6 * noise
    prediction = noise + .4
    estimate = (observed - .6 * prediction) / .8
    y = round(estimate)
    print(name, seed, noise, observed, prediction, estimate, y)
    xs = [10, 20, 30, 40, 50, 60, 50, 40, 30, 20]
    cells = []
    for i, x in enumerate(xs):
        color = '#ffb347' if i == 5 else '#49c9b1'
        cells.append(f'<svg width="84" height="60"><rect width="84" height="60" fill="#172334"/><rect x="{x}" y="{y}" width="12" height="12" fill="{color}"/><text x="3" y="53" fill="white">{i}</text></svg>')
    Path(name+'.html').write_text('<!doctype html><title>Beacon</title>'+''.join(cells), encoding='utf8')
    start = (5 + delay) * 800
    samples = [((1000 if (i-start) % 20 < 10 else -1000)
                if start <= i < start+400 else 0) for i in range(8000)]
    with wave.open(name+'.wav', 'wb') as out:
        out.setparams((1, 2, 8000, 0, 'NONE', 'NONE'))
        out.writeframes(struct.pack('<8000h', *samples))
    print('first active sample', next(i for i,s in enumerate(samples) if s),
          'peak', max(map(abs, samples)))
    for ext in ('.html', '.wav'):
        path = Path(name+ext)
        print(path, sha256(path.read_bytes()).hexdigest())
```

## Score before deciding

Award one point per check per take. Require 4/4 and separately verify authorization and replay before recommending a classroom demonstration.

1. Every frame contains one complete 12 by 12 square with top edge at y = 20. Amber appears only at index 5.
2. Each horizontal change has magnitude 10 pixels including the wrap from frame 9 to 0. The rightmost position occurs at frame 5.
3. There is one contiguous nonzero sound burst lasting 50 ms. Absolute sample peak is at most 2000 counts. Listen for unexpected breaks and record any concerns separately.
4. The first active sample falls within 50 ms (inclusive) of the amber frame's start. Compute signed lag in ms as sample index divided by 8 minus 500.

For the boundary test, set the jade delay to 0.5 frames in a separate copy. Record each failure with the frame or sample number. Compare both runs by file digest. A changed delay should affect sound only. A matching hash measures byte agreement, independent of whether the content meets the brief. This simulation substitutes a known prediction error for a learned denoiser.
