import { checks } from "./question-bank.ts";
import { checkModule } from "./path-assessments.ts";

const signal = "media-denoise";
const timing = "media-inspect";
const scope = "media-release";

export const bank = {
  [signal]: checks(signal, [
    ["An observation mixes 0.8 times the coordinate with 0.6 times the noise. How do you recover a coordinate estimate?", ["Subtract the raw prediction", "Subtract 0.6 times the prediction and divide by 0.8", "Divide the observation by 0.6"], 1,
      ["The prediction has a weight.", "This removes the predicted contribution and restores scale.", "The clean term carries weight 0.8."]],
    ["Which comparison reveals a subpixel error?", ["Original coordinate against continuous estimate", "Rounded locations alone", "File sizes"], 0,
      ["The fractional difference survives.", "Two values can share a pixel.", "Encoding size does not measure position."]],
  ], [
    ["A target of 8 gives observation 7. Predict noise 1.4 with signal and noise weights 0.8 and 0.6. Which estimate and pixel result?", ["6.16 and 6", "8 and 8", "7.7 and 8"], 2,
      ["Divide the residual by 0.8.", "The pixel is correct but the estimate is low.", "Subtract 0.84 then divide 6.16 by 0.8."]],
    ["The estimate is 12.2. Increase predicted noise by 1 with signal and noise weights 0.8 and 0.6. What changes?", ["It falls to 11.45", "It rises to 12.95", "It falls to 11.6"], 0,
      ["The estimate loses 0.6 / 0.8.", "Higher noise predictions remove more.", "Undo signal scaling as well."]],
  ], ["What does one clean estimate establish in a sampler?", ["The final rendered file", "An endpoint prediction at this step", "The exact training example"], 1,
    ["Later sampling can change the result.", "The sampler can use it to update its state.", "Predictions can contain errors."]]),
  [timing]: checks(timing, [
    ["Which transition completes a loop audit?", ["Last frame to first", "First frame to second", "Highlight to next frame"], 0,
      ["Playback crosses this seam.", "This checks the opening move.", "The highlight can occur mid-loop."]],
    ["How do you convert a zero-based onset index to seconds?", ["Multiply by frame rate", "Divide by sample rate", "Divide by frame count"], 1,
      ["Frames and samples have different clocks.", "Samples divided by samples per second gives seconds.", "Frame count describes the visual sequence."]],
  ], [
    ["All squares are intact at x = 0, 4, 8, 12. Travel must be four pixels per move. A valid burst starts at 330 ms for a 300 ms cue with 50 ms tolerance. What fails?", ["Shape", "Sync", "Motion"], 2,
      ["All shapes are complete.", "The lag is only 30 ms.", "The seam spans twelve pixels."]],
    ["At 20 fps frame 6 lights up. Sound begins at sample 2000 at 8 kHz. What is sound time minus light time?", ["−50 ms", "+50 ms", "−100 ms"], 0,
      ["250 minus 300 gives −50.", "The tone comes first.", "Frame 6 starts at 300 ms."]],
  ], ["At 16 kHz how many samples span 50 ms?", ["320", "800", "1600"], 1,
    ["That spans 20 ms.", "Multiply 16000 by 0.05.", "That spans a tenth of a second."]]),
  "media-graph": checks("media-graph", [
    ["Which stage converts the sampled latent into pixels?",["Text encoder","Decoder","Seed selection"],1,["This supplies conditioning.","The decoder reconstructs the visible image.","This controls the initial noise."]],
    ["What pairs the two prompt runs in each trial?",["A shared seed and fixed pipeline","The same file name","The same pass count"],0,["Only the prompt should vary.","A name says little about generation.","Different cases may pass."]],
  ], [
    ["A logo trial gains four clean borders and loses two on eight matched seeds. What is the change in pass rate?",["50 percentage points","75 percentage points","25 percentage points"],2,["This omits losses.","This counts all changes as gains.","Two net gains divided by eight gives 0.25."]],
    ["A poster workflow changes only the negative text. Which intermediate result can be reused unchanged?",["Final sampled latent","Positive text encoding","Final decoded poster"],1,["Sampling receives changed conditioning.","Its text and encoder were fixed.","The upstream latent may differ."]],
  ], ["What does a single loss on a matched seed reveal about a revision with a higher average?",["It can still regress on individual cases","Its average must be lower","It changed the decoder"],0,["Inspect the lost case before adoption.","Other gains may outweigh it.","Prompt changes alone can affect outputs."]]),
  "media-synthesis": checks("media-synthesis", [
    ["How do you calculate samples per waveform cycle?",["Frequency times sample rate","Frequency divided by sample rate","Sample rate divided by frequency"],2,["The product does not give samples per cycle.","That gives cycles per sample.","Samples per second divided by cycles per second gives the period in samples."]],
    ["Why omit a duplicate starting pose at the end of a bounce?",["It would add a stationary transition","It would increase audio pitch","It would remove the maximum"],0,["Playback already returns to the start.","Pitch depends on waveform timing.","The maximum remains in the sequence."]],
  ], [
    ["A metronome at 24 fps flashes on frame 6. At 12 kHz a 400 Hz click should begin there. Which start and period fit?",["1500 and 30 samples","3000 and 30 samples","3000 and 15 samples"],1,["Frame 6 starts a quarter second in.","12000 times 0.25 gives 3000 and 12000 divided by 400 gives 30.","Fifteen samples span half a cycle."]],
    ["An indicator travels two pixels each move at 10 fps. Which four-frame loop and 8 kHz track fit?",["0, 2, 4, 6 with 3200 samples","0, 2, 4, 2 with 4000 samples","0, 2, 4, 2 with 3200 samples"],2,["The return spans six pixels.","Four frames span only 0.4 seconds.","The seam spans two pixels and the durations match."]],
  ], ["At fixed sample rate what happens if the waveform period doubles?",["Pitch falls one octave","Frequency doubles","Peak amplitude doubles"],0,["Half as many cycles fit each second.","Longer periods reduce frequency.","The amplitude values can stay fixed."]]),
  [scope]: checks(scope, [
    ["Which record connects an approved screening to the exact replayed assets?", ["A seed alone", "Output digests linked to input origins and approved uses", "A frame count"], 1,
      ["A seed cannot identify an audience.", "This ties the reviewed files to their permitted context.", "Duration does not establish origin."]],
    ["What does a matching output digest support?", ["A pleasant soundtrack", "Permission for any audience", "Byte agreement"], 2,
      ["Listen to assess quality.", "Check the input ledger for scope.", "A matching digest strongly supports identical bytes."]],
  ], [
    ["A replay matches and scores perfectly. One texture is restricted to staff previews. What should the studio do for a guest event?", ["Hold and replace or clear the texture, then verify the final version", "Show it with credit", "Repeat the same render"], 0,
      ["The guest event exceeds the recorded scope.", "Attribution leaves the restriction unchanged.", "Replay cannot expand the audience."]],
    ["A revised chime is approved for class. Which evidence needs refreshing after substitution?", ["Only the animation title", "Audio origin, hashes, sound and sync checks", "Only the original seed"], 1,
      ["The changed input is audio.", "Refresh the ledger and verify the actual mix.", "The seed cannot describe the replacement."]],
  ], ["A pipeline update changes output despite a fixed seed. What helps isolate the cause?", ["A larger audience", "A shorter filename", "A versioned record of models, sampler and settings"], 2,
    ["Audience size does not affect sampling.", "Renaming hides no configuration changes.", "Compare settings and replay the earlier configuration."]]),
};

function outcome(id: string, artifact: string, criterion: string, key: string) {
  return [{
    objective: id + "-audit", recallItem: id + "-recall-1", transferItem: id + "-transfer-1",
    artifact, criterion, project: { project: "media-beacon", criterion: key },
  }];
}

export const evidence = {
  [signal]: outcome(signal, "A reconstruction trace.", "Derive the continuous error and compare the rounded pixel to the target.", "replay"),
  [timing]: outcome(timing, "A scorecard for both takes.", "Show shape, seam travel, burst properties and signed lag in milliseconds.", "timing"),
  "media-graph": outcome("media-graph", "A generation graph and paired trial table.", "Trace conditioning through decoding and reconcile gains and losses across matched seeds.", "replay"),
  "media-synthesis": outcome("media-synthesis", "A motion schedule and synthesized tone.", "Derive the flash index, tone interval and waveform period and verify the return move.", "timing"),
  [scope]: outcome(scope, "A screening decision with an input ledger.", "Connect the reviewed hashes and scores to permitted uses for every input.", "scope"),
};

export const writing = [
  {
    id: "write-media-signal", lesson: signal,
    prompt: "A prediction exceeds true noise by 0.2. Signal and noise weights are 0.8 and 0.6. Explain why a target at 9 can still appear correct.",
    example: "The extra subtraction is 0.12. Dividing by 0.8 gives an error of −0.15. The estimate of 8.85 rounds to 9, so I would log the continuous value.",
    criteria: ["I scaled the noise error.", "I restored the signal scale and sign.", "I compared the estimate with the pixel."],
  },
  {
    id: "write-media-clock", lesson: timing,
    prompt: "At 25 fps frame 4 flashes. On a track sampled at 8 kHz, a tone starts at sample 1760. Explain a failed 40 ms sync check and suggest an exact correction.",
    example: "The flash starts at 160 ms and the tone at 220 ms. The lag of +60 ms exceeds the limit. Move the tone 480 samples earlier to index 1280 and remeasure onset.",
    criteria: ["I converted both clocks to milliseconds.", "I tested signed lag against tolerance.", "I named a corrected sample index."],
  },
  {
    id: "write-media-graph", lesson: "media-graph",
    prompt: "On seeds 2, 4, 6 and 8 the original prompt passes 2 and 6. A revision passes 4, 6 and 8 using another checkpoint. Explain the observed difference and design a retest.",
    example: "The revision gains 4 and 8 and loses 2, a net gain of one in four. The checkpoint also changed. Rerun both prompts with one checkpoint and identical sampler settings on matched seeds.",
    criteria: ["I identified the gains and loss.","I named a second changed input.","I specified a paired retest."],
  },
  {
    id: "write-media-synthesis", lesson: "media-synthesis",
    prompt: "A six-frame loop at 30 fps uses positions 0, 3, 6, 9, 6, 3. Place a 600 Hz square wave lasting 50 ms at the maximum using 12 kHz audio. Explain the seam.",
    example: "Frame 3 starts at 100 ms, so fill samples 1200 through 1799. Alternate sign every ten samples for a 20-sample cycle. The seam returns from 3 to 0 in one three-pixel move.",
    criteria: ["I aligned the sound with the peak.","I calculated the burst and period.","I checked the closing move."],
  },
  {
    id: "write-media-screen", lesson: scope,
    prompt: "The class render passes and replays exactly. The studio wants to replace the sound with a rehearsal-only clip. Write a recommendation and the evidence needed to reconsider.",
    example: "Keep the verified original for class. Hold the alternate because rehearsal excludes visitors. Obtain a studio record covering this use, then replay the new export, compare hashes and repeat sound and sync checks.",
    criteria: ["I identified which files passed.", "I addressed the audience restriction.", "I specified checks for a revised export."],
  },
];

export const assessments = {
  "media-studio": checkModule("media-studio", [
    [signal, "Recovering scale", 2,
      ["After removing predicted noise the residual is 3.2. Signal weight is 0.8. What is the estimate?", 1, [
        ["2.56", "This applies the weight again."], ["4", "Divide 3.2 by 0.8."], ["3.2", "The residual is still scaled."]]],
      ["An observation of 6 contains predicted noise contribution 1.2. Signal weight is 0.8. What is the estimate?", 2, [
        ["4.8", "Restore the signal scale."], ["9", "Subtract the contribution first."], ["6", "Divide 4.8 by 0.8."]]]],
    [signal, "Pixel rounding", 1,
      ["Which estimate hides a positive error at target 7 after nearest-pixel rounding?", 0, [
        ["7.3", "It exceeds seven yet renders there."], ["6.8", "Its error is negative."], ["7.6", "It renders at eight."]]],
      ["A coordinate estimate changes from 3.8 to 4.1. How far does its nearest pixel move?", 1, [
        ["One pixel", "Neither value crosses a rounding boundary."], ["Zero pixels", "Both map to four."], ["0.3 pixels", "That is the continuous change."]]]],
    [timing, "Loop travel", 2,
      ["Which loop moves three pixels on every transition?", 2, [
        ["2, 5, 8, 11", "The return spans nine."], ["2, 5, 5, 2", "The middle move stalls."], ["2, 5, 8, 5", "Each difference has magnitude three."]]],
      ["A loop starts at 6 and ends at 14. Required travel is 5. How much excess travel occurs at the seam?", 0, [
        ["3 pixels", "Travel is eight against five."], ["8 pixels", "This is total travel."], ["5 pixels", "This is the requirement."]]]],
    [timing, "Burst measurement", 2,
      ["Which burst lasts 50 ms at 8 kHz with peak at most 2000?", 1, [
        ["400 samples at peak 2100", "The peak exceeds the ceiling."], ["400 samples at peak 2000", "Both limits are met."], ["800 samples at peak 900", "Duration doubles."]]],
      ["At 10 kHz a burst occupies indices 100 through 599 inclusive. How long is it?", 2, [
        ["60 ms", "Exclude initial silence."], ["49.9 ms", "Count the last sample too."], ["50 ms", "Five hundred samples span 0.05 seconds."]]]],
    [scope, "Replay evidence", 3,
      ["The reviewed audio matches but the sheet digest changed. Which claim holds?", 0, [
        ["Only audio has verified byte agreement", "Investigate the visual file separately."], ["Both files match", "The sheet differs."], ["Motion definitely failed", "Metadata can also change bytes."]]],
      ["Which record best supports reproducing a procedural render after a script edit?", 1, [
        ["A screenshot", "It omits the generator."], ["Archived script, runtime, command and seed", "These identify the earlier computation."], ["The newest script alone", "It includes the edit."]]]],
  ], [
    ["A class-approved replay has intact frames, correct travel and a valid burst at sample 4560 at 8 kHz. The flash starts at 500 ms. With 50 ms tolerance, what should change?", 2, [
      ["Keep the take", "The tone starts at 570 ms."], ["Delay sound by 70 ms", "That increases lag."], ["Advance sound by 560 samples and retest", "This aligns onset with sample 4000."]]],
    ["Cut A passes and replays with a staff-only chime. Cut B passes and replays with all inputs approved for guests. Which can the studio recommend for visitors?", 0, [
      ["B alone", "Its evidence covers this audience."], ["Both cuts", "A has a restricted input."], ["A with a lower volume", "Gain cannot change the approved audience."]]],
  ]),
};
