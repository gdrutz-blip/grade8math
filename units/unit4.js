/* UNIT 4 — Patterns, Algebra and Coding
   Story (as in the class materials): Pixie builds the video game Pixel Run at Pixie's Pixels game studio.
   Same template shape as units/unit3.js; see the comment at the top of that file.
   Answer types used here: "number" (negatives allowed), "money", "choice", and multi-part questions (parts).
   Python code is shown with code(); it prints exactly what the student would type. */
(function (MP) {
  "use strict";
  var R = MP.R, F = MP.F;

  // ---------- Story pieces ----------
  var CREW = ["Amara", "Priya", "Mateo", "Aiyana", "Kenji", "Fatima", "Noah", "Leila", "Diego", "Mei",
    "Omar", "Sofia", "Arjun", "Kwame", "Ana", "Hiro", "Nadia", "Elena", "Tariq", "Grace", "Samir", "Maya"];
  var THINGS = [["coins", "coin"], ["gems", "gem"], ["stars", "star"], ["keys", "key"], ["crystals", "crystal"]];

  function s(x) { return F.num(x, 4); }                 // 12.5, −3
  function b(x) { return F.br(x); }                     // (−5) for negatives
  function who() { return R.pick(CREW); }
  function until(make, ok) { for (var i = 0; i < 500; i++) { var v = make(); if (ok(v)) return v; } return make(); }
  function nz(a, c) { return until(function () { return R.int(a, c); }, function (v) { return v !== 0; }); }
  // term like 4n, n, −n, 0.5n
  function term(k, v) { return (k === 1 ? "" : k === -1 ? "−" : s(k)) + v; }
  // expression like 4n + 3, 4n − 3, 60 − 4n, 4n (rate, initial value, letter)
  function ex(rate, start, v) {
    v = v || "n";
    if (rate < 0) return (start ? s(start) + " − " : "−") + term(-rate, v);
    return term(rate, v) + (start > 0 ? " + " + s(start) : start < 0 ? " − " + s(-start) : "");
  }
  // two terms joined with the right sign: "3c + 2g", "3c − 2g"
  function join(parts) {
    var out = "";
    parts.forEach(function (p, i) {
      var k = p[0], v = p[1] || "";
      if (k === 0) return;
      var mag = Math.abs(k), t = v ? (mag === 1 ? v : s(mag) + v) : s(mag);
      if (!out) out = (k < 0 ? "−" : "") + t;
      else out += (k < 0 ? " − " : " + ") + t;
    });
    return out || "0";
  }
  function val(rate, start, n) { return F.roundTo(rate * n + start, 6); }
  // "Step 1: 9 · Step 2: 13 · …"
  function pat(rate, start, from, to, word) {
    var out = [];
    for (var n = from; n <= to; n++) out.push((word || "Step") + " " + n + ": <b>" + s(val(rate, start, n)) + "</b>");
    return out.join(" &nbsp;·&nbsp; ");
  }
  function list(arr) { return arr.map(s).join(", "); }
  // Python code block (plain text, shown as typed)
  function code(lines) {
    return "<code class='code-block'>" + lines.join("\n").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;") + "</code>";
  }
  function pyList(arr) { return "[" + arr.join(", ") + "]"; }
  function sum(arr) { return arr.reduce(function (a, c) { return a + c; }, 0); }
  function lt(t) { return t.replace(/</g, "&lt;"); }   // a < sign inside steps

  // ---------- Lessons ----------
  var lessons = [
    { id: "L1", n: 1, title: "Linear patterns",
      keyMove: "The same jump every step is the <b>rate of change</b>. The value at step 0 is the <b>initial value</b>." },
    { id: "L2", n: 2, title: "Representing patterns",
      keyMove: "Expression = <b>rate × n + initial value</b>. Check it: n = 0 must give the initial value." },
    { id: "L3", n: 3, title: "Pattern rules",
      keyMove: "Predict: put the step number in. Find the step: <b>subtract the start, then divide by the rate</b>." },
    { id: "L4", n: 4, title: "Decimal and fraction patterns",
      keyMove: "Same form: rate × n + initial value. <b>Line up the decimal points.</b> (0.9 + 0.2 = 1.1, not 0.11)" },
    { id: "L5", n: 5, title: "Evaluating expressions",
      keyMove: "Put each value in <b>brackets</b>, then <b>multiply before you add or subtract</b>." },
    { id: "L6", n: 6, title: "Like terms",
      keyMove: "Like terms have the <b>same letter</b>. Add the numbers in front. A lone c means <b>1c</b>." },
    { id: "L7", n: 7, title: "Adding binomials",
      keyMove: "x-terms together, numbers together, <b>keep each sign</b>." },
    { id: "L8", n: 8, title: "Solving equations",
      keyMove: "Undo in reverse order. Do the <b>same thing to both sides</b>. Check by putting it back in." },
    { id: "L9", n: 9, title: "Multi-term equations",
      keyMove: "Combine like terms first. Unknown on both sides: <b>take the same term from both sides</b>." },
    { id: "L10", n: 10, title: "Inequalities",
      keyMove: "Solve like an equation. × or ÷ by a negative: <b>flip the sign</b>. Closed dot for ≤ ≥, open dot for &lt; &gt;." },
    { id: "L11", n: 11, title: "Coding with data",
      keyMove: "len = how many, sum = total, max − min = range, <b>sum ÷ len = mean</b>. Trace a loop one value at a time." },
    { id: "L12", n: 12, title: "Altering code",
      keyMove: "Change one thing, then <b>trace it again</b>. Inside the loop: total = total + p." }
  ];

  var templates = [];
  function add(id, lesson, level, generate) {
    templates.push({ id: id, lesson: lesson, level: level, generate: generate });
  }

  // =====================================================================
  // L1 — Linear patterns (C1.1)
  // =====================================================================
  add("U4L1-mild-rate", "L1", "mild", function () {
    var r = R.int(2, 9), b0 = R.int(1, 20), th = R.pick(THINGS);
    return {
      text: "In Pixel Run, the " + th[0] + " in each level grow like this:<br>" + pat(r, b0, 1, 4, "Level") +
        "<br>What is the rate of change (the jump each level)?",
      answer: r, type: "number", unit: th[0],
      mistakes: [{ answer: val(r, b0, 1), message: "That's level 1. The rate is the jump from one level to the next." }],
      steps: ["Subtract next to each other: " + s(val(r, b0, 2)) + " − " + s(val(r, b0, 1)) + " = " + r + ", and " + s(val(r, b0, 3)) + " − " + s(val(r, b0, 2)) + " = " + r + ".",
        "The jump is the same every time, so the rate of change is <b>" + r + "</b> " + th[0] + " each level."]
    };
  });

  add("U4L1-mild-next", "L1", "mild", function () {
    var r = R.int(3, 12), b0 = R.int(2, 30), name = who();
    return {
      text: name + " tracks the points in Pixel Run:<br>" + pat(r, b0, 1, 4) + "<br>How many points at step 6?",
      answer: val(r, b0, 6), type: "number", unit: "points",
      mistakes: [{ answer: val(r, b0, 5), message: "That's step 5. Keep going one more step." }],
      steps: ["The rate is " + s(val(r, b0, 2)) + " − " + s(val(r, b0, 1)) + " = " + r + " each step.",
        "Step 5: " + s(val(r, b0, 4)) + " + " + r + " = " + s(val(r, b0, 5)) + ".",
        "Step 6: " + s(val(r, b0, 5)) + " + " + r + " = <b>" + s(val(r, b0, 6)) + "</b>"]
    };
  });

  add("U4L1-mild-linear", "L1", "mild", function () {
    var lin = R.int(0, 1) === 1, r = R.int(2, 8), v0 = R.int(1, 15), vals = [v0];
    var bump = R.int(1, 3);
    for (var i = 1; i < 5; i++) vals.push(vals[i - 1] + (lin ? r : r + (i === 2 || i === 4 ? bump : 0)));
    var jumps = vals.slice(1).map(function (v, i) { return v - vals[i]; });
    var ans = lin ? "Linear" : "Not linear";
    return {
      text: "Pixie's level sizes are " + list(vals) + ". Is the pattern linear?",
      answer: ans, type: "choice", options: ["Linear", "Not linear"], maxTries: 1,
      steps: ["The jumps are " + jumps.join(", ") + ".",
        (lin ? "The jump is the same every time" : "The jumps are not all the same") + ", so the pattern is <b>" + ans + "</b>."]
    };
  });

  add("U4L1-med-initial", "L1", "medium", function () {
    var r = R.int(3, 12), b0 = R.int(4, 40), th = R.pick(THINGS);
    return {
      text: "The " + th[0] + " at each step of a Pixel Run level:<br>" + pat(r, b0, 1, 4) +
        "<br>What is the initial value (the value at step 0)?",
      answer: b0, type: "number", unit: th[0],
      mistakes: [{ answer: val(r, b0, 1), message: "That's step 1. Work back one step to step 0." },
        { answer: r, message: "That's the rate. The initial value is the value at step 0." }],
      steps: ["The rate is " + r + " each step.",
        "Work back one step: " + s(val(r, b0, 1)) + " − " + r + " = <b>" + s(b0) + "</b>. That's step 0."]
    };
  });

  add("U4L1-med-shrink", "L1", "medium", function () {
    var r = R.int(2, 9), b0 = R.int(40, 120);
    return {
      text: "Pixie's shield gets weaker each hit:<br>" + pat(-r, b0, 1, 4, "Hit") +
        "<br>What is the rate of change? (Use a minus sign if it shrinks.)",
      answer: -r, type: "number",
      mistakes: [{ answer: r, message: "Right size, but the pattern is shrinking, so the rate is negative." }],
      steps: ["Subtract: " + s(val(-r, b0, 2)) + " − " + s(val(-r, b0, 1)) + " = " + s(-r) + ".",
        "It goes down by " + r + " each hit, so the rate of change is <b>" + s(-r) + "</b>."]
    };
  });

  add("U4L1-med-later", "L1", "medium", function () {
    var r = R.int(3, 11), b0 = R.int(2, 25), n = R.int(9, 15);
    return {
      text: "A Pixel Run level has this many blocks:<br>" + pat(r, b0, 1, 3) + "<br>How many blocks at step " + n + "?",
      answer: val(r, b0, n), type: "number", unit: "blocks",
      mistakes: [{ answer: r * n, message: "Don't forget the initial value (step 0)." },
        { answer: val(r, b0, 1) + r * n, message: "Start from step 0, not step 1." }],
      steps: ["Rate: " + r + " each step. Step 0: " + s(val(r, b0, 1)) + " − " + r + " = " + s(b0) + ".",
        "Step " + n + ": " + r + " × " + n + " + " + s(b0) + " = " + s(r * n) + " + " + s(b0) + " = <b>" + s(val(r, b0, n)) + "</b>"]
    };
  });

  add("U4L1-spicy-gap", "L1", "spicy", function () {
    var r = R.int(3, 12), b0 = R.int(2, 30), a = R.int(2, 4), c = a + R.int(3, 5);
    return {
      text: "Pixie's notes are smudged. The pattern is linear. Step " + a + " is <b>" + s(val(r, b0, a)) + "</b> and step " + c +
        " is <b>" + s(val(r, b0, c)) + "</b>. What is the rate of change?",
      answer: r, type: "number",
      mistakes: [{ answer: val(r, b0, c) - val(r, b0, a), message: "That's the change over " + (c - a) + " steps. Divide by the number of steps." }],
      steps: ["Change in value: " + s(val(r, b0, c)) + " − " + s(val(r, b0, a)) + " = " + s(r * (c - a)) + ".",
        "Number of steps: " + c + " − " + a + " = " + (c - a) + ".",
        "Rate: " + s(r * (c - a)) + " ÷ " + (c - a) + " = <b>" + r + "</b> each step."]
    };
  });

  add("U4L1-spicy-gap-initial", "L1", "spicy", function () {
    var r = R.int(2, 10), b0 = R.int(3, 40), a = R.int(2, 4), c = a + R.int(2, 4);
    return {
      text: "A linear pattern has <b>" + s(val(r, b0, a)) + "</b> at step " + a + " and <b>" + s(val(r, b0, c)) + "</b> at step " + c +
        ". What is the initial value (step 0)?",
      answer: b0, type: "number",
      mistakes: [{ answer: val(r, b0, a) - r, message: "That's only one step back. Go all the way back to step 0." }],
      steps: ["Rate: (" + s(val(r, b0, c)) + " − " + s(val(r, b0, a)) + ") ÷ (" + c + " − " + a + ") = " + s(r * (c - a)) + " ÷ " + (c - a) + " = " + r + ".",
        "Go back " + a + " steps from step " + a + ": " + s(val(r, b0, a)) + " − " + r + " × " + a + " = " + s(val(r, b0, a)) + " − " + s(r * a) + " = <b>" + s(b0) + "</b>"]
    };
  });

  add("U4L1-spicy-shrink-initial", "L1", "spicy", function () {
    var r = R.int(3, 9), b0 = R.int(70, 150), a = R.int(3, 5);
    return {
      text: "Pixie's timer counts down the same amount each step:<br>" + pat(-r, b0, a, a + 2) +
        "<br>What did the timer show at step 0?",
      answer: b0, type: "number", unit: "seconds",
      mistakes: [{ answer: val(-r, b0, a) - r * a, message: "The timer goes DOWN each step, so going back in time it goes UP. Add." }],
      steps: ["Rate: " + s(val(-r, b0, a + 1)) + " − " + s(val(-r, b0, a)) + " = " + s(-r) + " each step.",
        "Go back " + a + " steps to step 0: add " + r + " × " + a + " = " + s(r * a) + ".",
        s(val(-r, b0, a)) + " + " + s(r * a) + " = <b>" + s(b0) + "</b>"]
    };
  });

  // =====================================================================
  // L2 — Representing patterns (C1.2)
  // =====================================================================
  add("U4L2-mild-table", "L2", "mild", function () {
    var r = R.int(2, 9), b0 = R.int(1, 25);
    return {
      text: "Write the expression for this pattern in the form <b>rate × n + initial value</b>:<br>" + pat(r, b0, 0, 3) +
        "<br>Fill in the two numbers: ___n + ___",
      parts: [
        { label: "Number in front of n", answer: r, type: "number",
          mistakes: [{ answer: b0, message: "That's the initial value. The number in front of n is the rate." }] },
        { label: "Number added", answer: b0, type: "number",
          mistakes: [{ answer: val(r, b0, 1), message: "That's step 1. Use step 0." }] }
      ],
      steps: ["Rate: " + s(val(r, b0, 1)) + " − " + s(b0) + " = " + r + ". Initial value (step 0): " + s(b0) + ".",
        "Expression: <b>" + ex(r, b0) + "</b>. Check n = 0: " + r + "(0) + " + s(b0) + " = " + s(b0) + " ✓",
        "Number in front of n: <b>" + r + "</b>. Number added: <b>" + s(b0) + "</b>."]
    };
  });

  add("U4L2-mild-story", "L2", "mild", function () {
    var r = R.int(2, 12), b0 = R.int(5, 40), th = R.pick(THINGS), name = who();
    return {
      text: name + " starts Pixel Run with <b>" + b0 + " " + th[0] + "</b> and collects <b>" + r + " " + th[0] +
        "</b> each level. The equation is c = ___n + ___, where n is the level. Fill in the numbers.",
      parts: [
        { label: "Number in front of n", answer: r, type: "number", mistakes: [{ answer: b0, message: "The number in front of n is what changes each level." }] },
        { label: "Number added", answer: b0, type: "number", mistakes: [{ answer: r, message: "The number added is what " + name + " starts with." }] }
      ],
      steps: ["Rate: " + r + " each level (that goes in front of n). Initial value: " + b0 + " (the start).",
        "c = <b>" + ex(r, b0) + "</b>. Number in front of n: <b>" + r + "</b>. Number added: <b>" + b0 + "</b>."]
    };
  });

  add("U4L2-mild-match", "L2", "mild", function () {
    var r = R.int(2, 9), b0 = until(function () { return R.int(1, 12); }, function (v) { return v !== r; });
    var ans = ex(r, b0), opts = R.shuffle([ans, ex(b0, r), ex(r + b0, 0), ex(r, val(r, b0, 1))]);
    return {
      text: "Which expression matches this pattern?<br>" + pat(r, b0, 0, 3),
      answer: ans, type: "choice", options: opts, maxTries: 2,
      steps: ["Rate (jump each step): " + r + ". Initial value (step 0): " + b0 + ".",
        "rate × n + initial value = <b>" + ans + "</b>. Check n = 1: " + r + " + " + b0 + " = " + s(val(r, b0, 1)) + " ✓"]
    };
  });

  add("U4L2-med-graph", "L2", "medium", function () {
    var r = R.int(2, 8), b0 = R.int(2, 20);
    var pts = [0, 1, 2, 3].map(function (n) { return "(" + n + ", " + s(val(r, b0, n)) + ")"; }).join(", ");
    return {
      text: "A dot graph of a Pixel Run pattern has the points " + pts + ". The equation is y = ___n + ___. Fill in the numbers.",
      parts: [
        { label: "Number in front of n", answer: r, type: "number", mistakes: [{ answer: b0, message: "The number in front of n is how much y goes up each step." }] },
        { label: "Number added", answer: b0, type: "number", mistakes: [{ answer: val(r, b0, 1), message: "Use the point where n = 0." }] }
      ],
      steps: ["Each dot is " + r + " higher than the one before: the rate is " + r + ".",
        "At n = 0 the dot is at " + b0 + ": the initial value is " + b0 + ".",
        "y = <b>" + ex(r, b0) + "</b>. Number in front of n: <b>" + r + "</b>. Number added: <b>" + b0 + "</b>."]
    };
  });

  add("U4L2-med-use", "L2", "medium", function () {
    var r = R.int(3, 15), b0 = R.int(5, 50), n = R.int(8, 25), th = R.pick(THINGS);
    return {
      text: "The " + th[0] + " in Pixel Run follow c = " + ex(r, b0) + ", where n is the level. How many " + th[0] + " at level " + n + "?",
      answer: val(r, b0, n), type: "number", unit: th[0],
      mistakes: [{ answer: (r + b0) * n, message: "Multiply first: " + r + " × " + n + ", then add " + b0 + "." },
        { answer: Number(String(r) + String(n)) + b0, message: r + "n means " + r + " × n." }],
      steps: ["c = " + r + "(" + n + ") + " + b0, "= " + s(r * n) + " + " + b0 + " = <b>" + s(val(r, b0, n)) + "</b>"]
    };
  });

  add("U4L2-med-shrink", "L2", "medium", function () {
    var r = R.int(2, 9), b0 = R.int(40, 100);
    var ans = ex(-r, b0);
    var opts = R.shuffle([ans, ex(r, b0), ex(-r, b0 - r), r + "n − " + b0]);
    return {
      text: "Which expression matches this shrinking pattern?<br>" + pat(-r, b0, 0, 3),
      answer: ans, type: "choice", options: opts, maxTries: 2,
      steps: ["It starts at " + b0 + " (step 0) and goes down " + r + " each step.",
        "Shrinking: start − rate × n = <b>" + ans + "</b>. Check n = 1: " + b0 + " − " + r + " = " + s(b0 - r) + " ✓"]
    };
  });

  add("U4L2-spicy-two-points", "L2", "spicy", function () {
    var r = R.int(3, 12), b0 = R.int(5, 40), a = R.int(2, 5), c = a + R.int(2, 5), name = who();
    return {
      text: name + " has <b>" + s(val(r, b0, a)) + " coins</b> at level " + a + " and <b>" + s(val(r, b0, c)) + " coins</b> at level " + c +
        ". The coins grow the same amount each level. Write c = ___n + ___.",
      parts: [
        { label: "Number in front of n", answer: r, type: "number",
          mistakes: [{ answer: r * (c - a), message: "Divide the change by the number of levels (" + (c - a) + ")." }] },
        { label: "Number added", answer: b0, type: "number",
          mistakes: [{ answer: val(r, b0, a) - r, message: "Go all the way back to level 0." }] }
      ],
      steps: ["Rate: (" + s(val(r, b0, c)) + " − " + s(val(r, b0, a)) + ") ÷ (" + c + " − " + a + ") = " + s(r * (c - a)) + " ÷ " + (c - a) + " = " + r + ".",
        "Level 0: " + s(val(r, b0, a)) + " − " + r + " × " + a + " = " + s(b0) + ".",
        "c = <b>" + ex(r, b0) + "</b>. Number in front of n: <b>" + r + "</b>. Number added: <b>" + b0 + "</b>."]
    };
  });

  add("U4L2-spicy-story-match", "L2", "spicy", function () {
    var r = R.int(3, 9), b0 = R.int(20, 60), shrink = R.int(0, 1) === 1, name = who();
    var ans = shrink ? "h = " + ex(-r, b0) : "h = " + ex(r, b0);
    var opts = R.shuffle(["h = " + ex(-r, b0), "h = " + ex(r, b0), "h = " + ex(b0, r), "h = " + ex(-b0, r * 10)]);
    return {
      text: name + "'s hero starts with <b>" + b0 + " health</b> and " + (shrink ? "loses" : "gains") + " <b>" + r +
        "</b> each turn. Which equation gives the health h after n turns?",
      answer: ans, type: "choice", options: opts, maxTries: 2,
      steps: ["Initial value: " + b0 + ". Rate: " + (shrink ? "−" : "+") + r + " each turn.",
        "The equation is <b>" + ans + "</b>. Check n = 1: " + b0 + (shrink ? " − " : " + ") + r + " = " + (shrink ? b0 - r : b0 + r) + " ✓"]
    };
  });

  add("U4L2-spicy-faster", "L2", "spicy", function () {
    var r1 = R.int(3, 9), r2 = until(function () { return R.int(3, 9); }, function (v) { return v !== r1; });
    var b1 = R.int(30, 60), b2 = R.int(2, 20);
    var ans = r1 > r2 ? "Path A" : "Path B";
    return {
      text: "Path A gives coins = " + ex(r1, b1) + ". Path B gives:<br>" + pat(r2, b2, 0, 3) +
        "<br>Which path's coins grow faster each level?",
      answer: ans, type: "choice", options: ["Path A", "Path B"], maxTries: 1,
      steps: ["Path A's rate is " + r1 + " (the number in front of n). Path B's rate is " + s(val(r2, b2, 1)) + " − " + b2 + " = " + r2 + ".",
        "The bigger rate grows faster: <b>" + ans + "</b>. (The start doesn't change how fast it grows.)"]
    };
  });

  // =====================================================================
  // L3 — Pattern rules: predict and work backwards (C1.3)
  // =====================================================================
  add("U4L3-mild-predict", "L3", "mild", function () {
    var r = R.int(2, 12), b0 = R.int(1, 30), n = R.int(10, 40);
    return {
      text: "Pixie's rule for the gems at step n is g = " + ex(r, b0) + ". How many gems at step " + n + "?",
      answer: val(r, b0, n), type: "number", unit: "gems",
      mistakes: [{ answer: r * n, message: "Don't forget to add " + b0 + "." }],
      steps: ["g = " + r + "(" + n + ") + " + b0, "= " + s(r * n) + " + " + b0 + " = <b>" + s(val(r, b0, n)) + "</b>"]
    };
  });

  add("U4L3-mild-back", "L3", "mild", function () {
    var r = R.int(2, 9), b0 = R.int(1, 20), n = R.int(6, 30), v = val(r, b0, n);
    return {
      text: "The rule is g = " + ex(r, b0) + ". At which step does the pattern reach <b>" + v + "</b>?",
      answer: n, type: "number",
      mistakes: [{ answer: F.roundTo(v / r, 2), message: "Subtract the start (" + b0 + ") first, then divide." },
        { answer: v - b0, message: "Now divide by the rate, " + r + "." }],
      steps: ["Subtract the start: " + v + " − " + b0 + " = " + s(v - b0) + ".",
        "Divide by the rate: " + s(v - b0) + " ÷ " + r + " = <b>" + n + "</b>.", "Check: " + r + "(" + n + ") + " + b0 + " = " + v + " ✓"]
    };
  });

  add("U4L3-mild-predict-shrink", "L3", "mild", function () {
    var r = R.int(2, 6), b0 = R.int(60, 120), n = R.int(4, Math.floor((b0 - 1) / r));
    return {
      text: "A shield starts at " + b0 + " and the rule is s = " + ex(-r, b0) + ". What is the shield after <b>" + n + " hits</b>?",
      answer: val(-r, b0, n), type: "number",
      mistakes: [{ answer: val(r, b0, n), message: "The shield shrinks: subtract " + r + " × " + n + "." }],
      steps: ["s = " + b0 + " − " + r + "(" + n + ")", "= " + b0 + " − " + s(r * n) + " = <b>" + s(val(-r, b0, n)) + "</b>"]
    };
  });

  add("U4L3-med-back-shrink", "L3", "medium", function () {
    var r = R.int(2, 8), b0 = R.int(80, 200), n = R.int(5, Math.floor((b0 - 1) / r)), v = val(-r, b0, n);
    return {
      text: "A countdown follows t = " + ex(-r, b0) + ". At which step does it show <b>" + v + "</b>?",
      answer: n, type: "number",
      mistakes: [{ answer: F.roundTo((b0 + v) / r, 2), message: "Find how much it has gone DOWN: " + b0 + " − " + v + "." }],
      steps: ["How far down from the start: " + b0 + " − " + v + " = " + s(b0 - v) + ".",
        "Divide by " + r + " each step: " + s(b0 - v) + " ÷ " + r + " = <b>" + n + "</b>."]
    };
  });

  add("U4L3-med-ever", "L3", "medium", function () {
    var r = R.int(3, 9), b0 = R.int(1, 20), n = R.int(8, 30), yes = R.int(0, 1) === 1;
    var v = yes ? val(r, b0, n) : val(r, b0, n) + R.int(1, r - 1), q = (v - b0) / r;
    var ans = yes ? "Yes" : "No";
    return {
      text: "The rule is g = " + ex(r, b0) + ". Is <b>" + v + "</b> ever exactly in the pattern?",
      answer: ans, type: "choice", options: ["Yes", "No"], maxTries: 1,
      steps: ["Work backwards: (" + v + " − " + b0 + ") ÷ " + r + " = " + s(v - b0) + " ÷ " + r + " = " + s(F.roundTo(q, 2)) + (yes ? "" : "…") + ".",
        (yes ? "A whole step (step " + n + "), so <b>Yes</b>." : "Not a whole step, so <b>No</b>, it's never exactly " + v + ".")]
    };
  });

  add("U4L3-med-first-past", "L3", "medium", function () {
    var r = R.int(3, 9), b0 = R.int(1, 25), n0 = R.int(8, 30);
    var T = val(r, b0, n0) - R.int(1, r - 1), ans = Math.ceil((T - b0) / r);
    return {
      text: "The rule is g = " + ex(r, b0) + ". At which step is the pattern <b>more than " + T + "</b> for the first time?",
      answer: ans, type: "number",
      mistakes: [{ answer: ans - 1, message: "At step " + (ans - 1) + " it's only " + s(val(r, b0, ans - 1)) + ". Round UP." }],
      steps: ["(" + T + " − " + b0 + ") ÷ " + r + " = " + s(T - b0) + " ÷ " + r + " ≈ " + s(F.roundTo((T - b0) / r, 2)) + ".",
        "Round up to the next whole step: " + ans + ".",
        "Check: step " + (ans - 1) + " gives " + s(val(r, b0, ans - 1)) + " (not more), step " + ans + " gives " + s(val(r, b0, ans)) + " ✓. Answer: <b>" + ans + "</b>"]
    };
  });

  add("U4L3-spicy-exact", "L3", "spicy", function () {
    var r = R.int(3, 9), b0 = R.int(1, 25), n0 = R.int(8, 30), T = val(r, b0, n0);
    return {
      text: "The rule is g = " + ex(r, b0) + ". At which step is the pattern <b>more than " + T + "</b> for the first time?",
      answer: n0 + 1, type: "number",
      mistakes: [{ answer: n0, message: "At step " + n0 + " it's exactly " + T + ", which is not MORE than " + T + "." }],
      steps: ["(" + T + " − " + b0 + ") ÷ " + r + " = " + n0 + ", so step " + n0 + " is exactly " + T + ".",
        "“More than” means the next step: <b>" + (n0 + 1) + "</b> (" + s(val(r, b0, n0 + 1)) + ")."]
    };
  });

  add("U4L3-spicy-below", "L3", "spicy", function () {
    var r = R.int(3, 9), b0 = R.int(100, 250), n0 = R.int(6, Math.floor((b0 - 20) / r));
    var T = val(-r, b0, n0) - R.int(1, r - 1), ans = Math.ceil((b0 - T) / r);
    return {
      text: "A shield follows s = " + ex(-r, b0) + ", where n is the number of hits. After how many hits is it <b>below " + T + "</b> for the first time?",
      answer: ans, type: "number", unit: "hits",
      mistakes: [{ answer: ans - 1, message: "After " + (ans - 1) + " hits it's still " + s(val(-r, b0, ans - 1)) + ". Round UP." }],
      steps: ["It has to drop " + b0 + " − " + T + " = " + s(b0 - T) + ".", s(b0 - T) + " ÷ " + r + " ≈ " + s(F.roundTo((b0 - T) / r, 2)) + ". Round up: " + ans + ".",
        "Check: " + (ans - 1) + " hits → " + s(val(-r, b0, ans - 1)) + ", " + ans + " hits → " + s(val(-r, b0, ans)) + " ✓. Answer: <b>" + ans + "</b>"]
    };
  });

  add("U4L3-spicy-highest", "L3", "spicy", function () {
    var r = R.pick([15, 20, 25, 30, 40, 50]), b0 = R.pick([50, 100, 150, 200]), n0 = R.int(8, 25);
    var have = val(r, b0, n0) + R.int(1, r - 1), name = who();
    return {
      text: "Level n of Pixel Run needs " + ex(r, b0) + " XP. " + name + " has <b>" + have + " XP</b>. What is the highest level " + name + " can unlock?",
      answer: n0, type: "number",
      mistakes: [{ answer: n0 + 1, message: "Level " + (n0 + 1) + " needs " + s(val(r, b0, n0 + 1)) + " XP. Round DOWN here." }],
      steps: ["(" + have + " − " + b0 + ") ÷ " + r + " = " + s(have - b0) + " ÷ " + r + " ≈ " + s(F.roundTo((have - b0) / r, 2)) + ".",
        "Not enough for the next whole level, so round down: " + n0 + ".",
        "Check: level " + n0 + " needs " + s(val(r, b0, n0)) + " ✓, level " + (n0 + 1) + " needs " + s(val(r, b0, n0 + 1)) + " ✗. Answer: <b>" + n0 + "</b>"]
    };
  });

  // =====================================================================
  // L4 — Decimal and fraction patterns (C1.4)
  // =====================================================================
  add("U4L4-mild-rate", "L4", "mild", function () {
    var r = R.pick([0.2, 0.3, 0.4, 0.5, 0.25, 0.75, 1.5]), b0 = R.step(0.5, 6, 0.5);
    return {
      text: "Pixie's jump height (in metres) at each level:<br>" + pat(r, b0, 1, 4, "Level") + "<br>What is the rate of change?",
      answer: r, type: "number", unit: "m",
      steps: ["Line up the decimals and subtract: " + s(val(r, b0, 2)) + " − " + s(val(r, b0, 1)) + " = " + s(r) + ".",
        "Same jump every level, so the rate is <b>" + s(r) + "</b> m each level."]
    };
  });

  add("U4L4-mild-next", "L4", "mild", function () {
    var r = R.pick([0.2, 0.3, 0.4, 0.6, 0.7]), b0 = until(function () { return R.step(0.1, 2.5, 0.1); }, function (v) {
      var a = F.roundTo(v + 3 * r, 6), c = F.roundTo(v + 4 * r, 6); return Math.floor(a) !== Math.floor(c);
    });
    var v4 = val(r, b0, 4), wrong = F.roundTo(Math.floor(val(r, b0, 3)) + (Math.round((val(r, b0, 3) % 1) * 10) + Math.round(r * 10)) / 100, 2);
    return {
      text: "What comes next?<br>" + pat(r, b0, 0, 3),
      answer: v4, type: "number",
      mistakes: wrong !== v4 ? [{ answer: wrong, message: "Line up the decimal points. Tenths + tenths can make a whole one." }] : [],
      steps: ["The rate is " + s(r) + " each step.", s(val(r, b0, 3)) + " + " + s(r) + " = <b>" + s(v4) + "</b> (line up the decimal points)."]
    };
  });

  add("U4L4-mild-predict", "L4", "mild", function () {
    var r = R.pick([0.5, 1.5, 2.5, 0.25]), b0 = R.int(1, 10), n = r === 0.25 ? R.pick([4, 8, 12, 16, 20]) : R.int(4, 20);
    return {
      text: "The jump height rule is h = " + ex(r, b0) + ". What is h at level " + n + "?",
      answer: val(r, b0, n), type: "number", unit: "m",
      steps: ["h = " + s(r) + "(" + n + ") + " + b0, "= " + s(r * n) + " + " + b0 + " = <b>" + s(val(r, b0, n)) + "</b>"]
    };
  });

  add("U4L4-med-initial", "L4", "medium", function () {
    var r = R.pick([0.2, 0.3, 0.4, 0.5, 0.25, 1.2, 1.5]), b0 = R.step(0.5, 8, 0.25);
    return {
      text: "A decimal pattern:<br>" + pat(r, b0, 1, 4) + "<br>What is the initial value (step 0)?",
      answer: b0, type: "number",
      mistakes: [{ answer: val(r, b0, 1), message: "That's step 1. Go back one step." }],
      steps: ["Rate: " + s(val(r, b0, 2)) + " − " + s(val(r, b0, 1)) + " = " + s(r) + ".",
        "Step 0: " + s(val(r, b0, 1)) + " − " + s(r) + " = <b>" + s(b0) + "</b>"]
    };
  });

  add("U4L4-med-fraction", "L4", "medium", function () {
    var b0 = R.int(1, 12), n = R.int(2, 15) * 2;
    return {
      text: "Pixie's rule is p = ½n + " + b0 + ". What is p at step " + n + "?",
      answer: n / 2 + b0, type: "number",
      mistakes: [{ answer: 2 * n + b0, message: "½n means half of n: divide by 2." }],
      steps: ["½ × " + n + " = " + (n / 2) + ".", (n / 2) + " + " + b0 + " = <b>" + s(n / 2 + b0) + "</b>"]
    };
  });

  add("U4L4-med-back", "L4", "medium", function () {
    var r = R.pick([0.25, 0.5, 1.5, 2.5]), b0 = R.step(1, 6, 0.5), n = r === 0.25 ? R.int(2, 10) * 4 : R.int(4, 24), v = val(r, b0, n);
    return {
      text: "The rule is h = " + ex(r, b0) + ". At which level is h = <b>" + s(v) + "</b>?",
      answer: n, type: "number",
      mistakes: [{ answer: F.roundTo((v - b0) * r, 2), message: "Divide by " + s(r) + ", don't multiply." }],
      steps: ["Subtract the start: " + s(v) + " − " + s(b0) + " = " + s(v - b0) + ".",
        "Divide by the rate: " + s(v - b0) + " ÷ " + s(r) + " = <b>" + n + "</b>" + (r === 0.5 ? " (÷ 0.5 is the same as × 2)" : r === 0.25 ? " (÷ 0.25 is the same as × 4)" : "") + "."]
    };
  });

  add("U4L4-spicy-timer", "L4", "spicy", function () {
    var t0 = R.int(8, 40);
    return {
      text: "A bonus timer starts at <b>" + t0 + " seconds</b> and drops <b>½ second</b> each step: t = " + t0 + " − ½n. At which step does it reach 0?",
      answer: t0 * 2, type: "number",
      mistakes: [{ answer: t0 / 2, message: "Dividing by ½ makes it bigger: ÷ ½ is the same as × 2." }],
      steps: ["It must drop " + t0 + " seconds, ½ each step.", t0 + " ÷ ½ = " + t0 + " × 2 = <b>" + (t0 * 2) + "</b>"]
    };
  });

  add("U4L4-spicy-past", "L4", "spicy", function () {
    var r = R.pick([0.3, 0.4, 0.6, 0.7]), b0 = R.step(0.5, 3, 0.5), T = R.int(6, 15) + R.pick([0, 0.5]);
    var q = (T - b0) / r, ans = Math.abs(q - Math.round(q)) < 1e-9 ? Math.round(q) + 1 : Math.ceil(q);
    return {
      text: "The rule is h = " + ex(r, b0) + ". At which step is h <b>more than " + s(T) + "</b> for the first time?",
      answer: ans, type: "number",
      mistakes: [{ answer: ans - 1, message: "Step " + (ans - 1) + " gives " + s(val(r, b0, ans - 1)) + ", not more than " + s(T) + "." }],
      steps: ["(" + s(T) + " − " + s(b0) + ") ÷ " + s(r) + " = " + s(T - b0) + " ÷ " + s(r) + " ≈ " + s(F.roundTo(q, 2)) + ".",
        "Check: step " + (ans - 1) + " → " + s(val(r, b0, ans - 1)) + ", step " + ans + " → " + s(val(r, b0, ans)) + ". First step more than " + s(T) + ": <b>" + ans + "</b>"]
    };
  });

  add("U4L4-spicy-savings", "L4", "spicy", function () {
    var r = R.pick([2.5, 3.25, 4.75, 1.5, 5.25]), b0 = R.step(5, 30, 0.25), w = R.int(6, 20), name = who();
    return {
      text: name + " saves for a new game. " + name + " starts with <b>" + F.money(b0) + "</b> and saves <b>" + F.money(r) + "</b> each week. How much after " + w + " weeks?",
      answer: F.roundTo(r * w + b0, 2), type: "money",
      mistakes: [{ answer: F.roundTo(r * w, 2), message: "Add what " + name + " started with." }],
      steps: ["Rule: m = " + s(r) + "w + " + s(b0) + ".", s(r) + " × " + w + " = " + F.money(r * w) + ".",
        F.money(r * w) + " + " + F.money(b0) + " = <b>" + F.money(r * w + b0) + "</b>"]
    };
  });

  // =====================================================================
  // L5 — Evaluating expressions (C2.2)
  // =====================================================================
  add("U4L5-mild-one", "L5", "mild", function () {
    var a = R.int(2, 9), c = R.int(1, 20), p = R.int(2, 12), plus = R.int(0, 1) === 1;
    var ans = plus ? a * p + c : a * p - c;
    return {
      text: "Evaluate <b>" + a + "p " + (plus ? "+" : "−") + " " + c + "</b> when p = " + p + ".",
      answer: ans, type: "number", zeroOk: true,
      mistakes: [{ answer: Number(String(a) + String(p)) + (plus ? c : -c), message: a + "p means " + a + " × p." }],
      steps: [a + "(" + p + ") " + (plus ? "+" : "−") + " " + c, "= " + (a * p) + " " + (plus ? "+" : "−") + " " + c + " = <b>" + s(ans) + "</b>"]
    };
  });

  add("U4L5-mild-two", "L5", "mild", function () {
    var a = R.int(2, 8), c = R.int(2, 6), x = R.int(3, 12), y = R.int(1, 9), ans = a * x - c * y;
    return {
      text: "Evaluate <b>" + a + "x − " + c + "y</b> when x = " + x + " and y = " + y + ".",
      answer: ans, type: "number", zeroOk: true,
      steps: [a + "(" + x + ") − " + c + "(" + y + ")", "= " + (a * x) + " − " + (c * y) + " = <b>" + s(ans) + "</b>"]
    };
  });

  add("U4L5-mild-neg", "L5", "mild", function () {
    var a = R.int(2, 9), c = R.int(1, 15), x = -R.int(1, 8), ans = a * x - c;
    return {
      text: "Evaluate <b>" + a + "x − " + c + "</b> when x = " + s(x) + ".",
      answer: ans, type: "number", zeroOk: true,
      mistakes: [{ answer: -a * x - c, message: "x is negative: " + a + " × " + b(x) + " is negative." }],
      steps: [a + b(x) + " − " + c, "= " + s(a * x) + " − " + c + " = <b>" + s(ans) + "</b>"]
    };
  });

  add("U4L5-med-score", "L5", "medium", function () {
    var p = R.int(4, 15), m = R.int(1, 8), bb = R.int(1, 10) * 2, ans = 3 * p - 2 * m + 0.5 * bb, name = who();
    return {
      text: "Pixel Run's score is <b>S = 3p − 2m + 0.5b</b> (p = points, m = misses, b = bonus). " + name + " has p = " + p + ", m = " + m + ", b = " + bb + ". What is S?",
      answer: ans, type: "number", zeroOk: true,
      mistakes: [{ answer: 3 * p + 2 * m + 0.5 * bb, message: "Misses take points away: subtract 2m." }],
      steps: ["S = 3(" + p + ") − 2(" + m + ") + 0.5(" + bb + ")", "= " + (3 * p) + " − " + (2 * m) + " + " + s(0.5 * bb) + " = <b>" + s(ans) + "</b>"]
    };
  });

  add("U4L5-med-negs", "L5", "medium", function () {
    var c = R.int(5, 20), m = -R.int(1, 9), bb = -R.int(1, 8) * 2, ans = c - 2 * m + 0.5 * bb;
    return {
      text: "Evaluate <b>" + c + " − 2m + 0.5b</b> when m = " + s(m) + " and b = " + s(bb) + ".",
      answer: ans, type: "number", zeroOk: true,
      mistakes: [{ answer: c + 2 * m + 0.5 * bb, message: "− 2 × " + b(m) + " is plus " + s(-2 * m) + ": two negatives make a positive." }],
      steps: [c + " − 2" + b(m) + " + 0.5" + b(bb), "= " + c + " + " + s(-2 * m) + " + " + b(0.5 * bb), "= <b>" + s(ans) + "</b>"]
    };
  });

  add("U4L5-med-both-neg", "L5", "medium", function () {
    var a = R.int(2, 7), c = R.int(2, 6), x = nz(-8, 8), y = -R.int(1, 9), ans = a * x - c * y;
    return {
      text: "Evaluate <b>" + a + "x − " + c + "y</b> when x = " + s(x) + " and y = " + s(y) + ".",
      answer: ans, type: "number", zeroOk: true,
      mistakes: [{ answer: a * x + c * y, message: "− " + c + " × " + b(y) + " is plus " + s(-c * y) + "." }],
      steps: [a + "(" + s(x) + ") − " + c + b(y), "= " + b(a * x) + " − " + b(c * y), "= " + s(a * x) + " + " + s(-c * y) + " = <b>" + s(ans) + "</b>"]
    };
  });

  add("U4L5-spicy-fractions", "L5", "spicy", function () {
    var x = R.int(1, 6) * 4, y = R.pick([-1, 1]) * R.int(1, 8) * 2, ans = 0.75 * x - 0.5 * y;
    return {
      text: "Evaluate <b>¾x − ½y</b> when x = " + x + " and y = " + s(y) + ".",
      answer: ans, type: "number", zeroOk: true,
      steps: ["¾ × " + x + " = " + x + " ÷ 4 × 3 = " + s(0.75 * x) + ".", "½ × " + b(y) + " = " + s(0.5 * y) + ".",
        s(0.75 * x) + " − " + b(0.5 * y) + " = <b>" + s(ans) + "</b>"]
    };
  });

  add("U4L5-spicy-decimal", "L5", "spicy", function () {
    var p = R.int(2, 20), q = R.int(1, 10) * 4, ans = F.roundTo(1.5 * p - 0.25 * q, 2);
    return {
      text: "Evaluate <b>1.5p − 0.25q</b> when p = " + p + " and q = " + q + ".",
      answer: ans, type: "number", zeroOk: true,
      steps: ["1.5(" + p + ") = " + s(1.5 * p) + ". 0.25(" + q + ") = " + s(0.25 * q) + " (a quarter of " + q + ").",
        s(1.5 * p) + " − " + s(0.25 * q) + " = <b>" + s(ans) + "</b>"]
    };
  });

  add("U4L5-spicy-compare", "L5", "spicy", function () {
    var v = until(function () {
      return { p1: R.int(5, 15), m1: R.int(0, 6), b1: R.int(0, 10) * 2, p2: R.int(5, 15), m2: R.int(0, 6), b2: R.int(0, 10) * 2 };
    }, function (v) { return 3 * v.p1 - 2 * v.m1 + 0.5 * v.b1 !== 3 * v.p2 - 2 * v.m2 + 0.5 * v.b2; });
    var A = 3 * v.p1 - 2 * v.m1 + 0.5 * v.b1, B = 3 * v.p2 - 2 * v.m2 + 0.5 * v.b2, n = R.pickTwo(CREW);
    var hi = A > B ? n[0] : n[1];
    return {
      text: "Score: <b>S = 3p − 2m + 0.5b</b>. " + n[0] + ": p = " + v.p1 + ", m = " + v.m1 + ", b = " + v.b1 + ". " + n[1] + ": p = " + v.p2 + ", m = " + v.m2 + ", b = " + v.b2 +
        ". How many more points does the winner have?",
      answer: Math.abs(A - B), type: "number", zeroOk: true, unit: "points",
      steps: [n[0] + ": 3(" + v.p1 + ") − 2(" + v.m1 + ") + 0.5(" + v.b1 + ") = " + s(A) + ".",
        n[1] + ": 3(" + v.p2 + ") − 2(" + v.m2 + ") + 0.5(" + v.b2 + ") = " + s(B) + ".",
        hi + " wins by " + s(Math.max(A, B)) + " − " + s(Math.min(A, B)) + " = <b>" + s(Math.abs(A - B)) + "</b>"]
    };
  });

  // =====================================================================
  // L6 — Like terms (C2.1)
  // =====================================================================
  add("U4L6-mild-lone", "L6", "mild", function () {
    var a = R.int(3, 9), c = R.int(1, a - 1);
    return {
      text: "Pixie's code has <b>" + a + "c − " + term(c, "c") + " + c</b>. Simplify. How many c's is that?",
      answer: a - c + 1, type: "number", unit: "c",
      mistakes: [{ answer: a - c, message: "A lone c means 1c. Add it too." }],
      steps: ["Numbers in front: " + a + " − " + c + " + 1 (a lone c is 1c).", "= <b>" + (a - c + 1) + "</b>c"]
    };
  });

  add("U4L6-mild-two", "L6", "mild", function () {
    var a = R.int(2, 9), c = R.int(2, 9), d = R.int(1, 9);
    return {
      text: "Simplify <b>" + a + "c + " + d + "g + " + c + "c</b>. Fill in: ___c + ___g",
      parts: [
        { label: "Number in front of c", answer: a + c, type: "number", mistakes: [{ answer: a + c + d, message: "c and g are not like terms. Only add the c's." }] },
        { label: "Number in front of g", answer: d, type: "number" }
      ],
      steps: ["Like terms: " + a + "c and " + c + "c → " + (a + c) + "c. The g's stay: " + d + "g.", "= <b>" + (a + c) + "</b>c + <b>" + d + "</b>g"]
    };
  });

  add("U4L6-mild-choice", "L6", "mild", function () {
    var a = R.int(2, 7), c = R.int(2, 7), d = R.int(2, 7), e = R.int(1, 5);
    var ans = join([[a + c, "x"], [d - e, "y"]]);
    var opts = R.shuffle(Array.from(new Set([ans, join([[a + c + d - e, "xy"]]), join([[a + c, "x"], [d + e, "y"]]), join([[a + c + d, "x"], [-e, "y"]])])));
    return {
      text: "Simplify <b>" + a + "x + " + d + "y + " + c + "x − " + e + "y</b>.",
      answer: ans, type: "choice", options: opts, maxTries: 2,
      steps: ["x-terms: " + a + " + " + c + " = " + (a + c) + ". y-terms: " + d + " − " + e + " = " + (d - e) + ".", "= <b>" + ans + "</b>"]
    };
  });

  add("U4L6-med-neg", "L6", "medium", function () {
    var a = R.int(2, 6), c = R.int(4, 12), d = R.int(1, 8), e = R.int(1, 8);
    return {
      text: "Simplify <b>" + a + "c − " + d + "g − " + c + "c + " + e + "g</b>. Fill in the numbers in front of c and g (they can be negative).",
      parts: [
        { label: "Number in front of c", answer: a - c, type: "number", zeroOk: true, mistakes: [{ answer: a + c, message: "Keep the sign in front of each term: it's − " + c + "c." }] },
        { label: "Number in front of g", answer: e - d, type: "number", mistakes: [{ answer: d + e, message: "Keep the sign: it's − " + d + "g." }], zeroOk: true }
      ],
      steps: ["c-terms: " + a + " − " + c + " = " + s(a - c) + ". g-terms: −" + d + " + " + e + " = " + s(e - d) + ".",
        "= " + join([[a - c, "c"], [e - d, "g"]]) + ". Numbers: <b>" + s(a - c) + "</b> and <b>" + s(e - d) + "</b>."]
    };
  });

  add("U4L6-med-numbers", "L6", "medium", function () {
    var a = R.int(2, 8), c = R.int(1, 7), k1 = R.int(2, 15), k2 = R.int(1, 15), sub = R.int(0, 1) === 1;
    var x = a + (sub ? -c : c), k = k1 - k2;
    if (x === 0) x = a + c, sub = false;
    return {
      text: "Simplify <b>" + a + "x + " + k1 + (sub ? " − " : " + ") + c + "x − " + k2 + "</b>. Fill in: ___x + ___",
      parts: [
        { label: "Number in front of x", answer: x, type: "number" },
        { label: "Number on its own", answer: k, type: "number", zeroOk: true, mistakes: [{ answer: k1 + k2, message: "It's − " + k2 + ": subtract." }] }
      ],
      steps: ["x-terms: " + a + (sub ? " − " : " + ") + c + " = " + x + ". Numbers: " + k1 + " − " + k2 + " = " + s(k) + ".",
        "= " + join([[x, "x"], [k, ""]]) + ". Numbers: <b>" + s(x) + "</b> and <b>" + s(k) + "</b>."]
    };
  });

  add("U4L6-med-eval", "L6", "medium", function () {
    var a = R.int(2, 9), c = R.int(1, a - 1), d = R.int(2, 8), x = R.int(2, 9);
    var co = a - c + d, ans = co * x;
    return {
      text: "Simplify <b>" + a + "c − " + c + "c + " + d + "c</b>, then find its value when c = " + x + ".",
      answer: ans, type: "number",
      steps: ["Simplify: " + a + " − " + c + " + " + d + " = " + co + ", so " + co + "c.", co + "(" + x + ") = <b>" + ans + "</b>"]
    };
  });

  add("U4L6-spicy-decimal", "L6", "spicy", function () {
    var a = R.pick([1.5, 2.5, 0.5, 3.5]), c = R.pick([0.5, 1.5, 2, 0.25]), d = R.pick([1.2, 0.8, 2.4]), e = R.pick([0.4, 0.6, 1.1]);
    return {
      text: "Simplify <b>" + s(a) + "m + " + s(d) + "k + " + s(c) + "m − " + s(e) + "k</b>. Fill in: ___m + ___k",
      parts: [
        { label: "Number in front of m", answer: F.roundTo(a + c, 2), type: "number" },
        { label: "Number in front of k", answer: F.roundTo(d - e, 2), type: "number" }
      ],
      steps: ["m-terms: " + s(a) + " + " + s(c) + " = " + s(a + c) + ". k-terms: " + s(d) + " − " + s(e) + " = " + s(d - e) + ".",
        "= <b>" + s(a + c) + "</b>m + <b>" + s(d - e) + "</b>k"]
    };
  });

  add("U4L6-spicy-missing", "L6", "spicy", function () {
    var a = R.int(2, 9), c = R.int(1, 8), t = R.int(2, 12), miss = t - a + c;
    if (miss <= 0) { t = a + R.int(1, 6); miss = t - a + c; }
    return {
      text: "Pixie lost a number: <b>" + a + "c + ___c − " + c + "c = " + t + "c</b>. What is the missing number?",
      answer: miss, type: "number",
      mistakes: [{ answer: t - a - c, message: "Taking away " + c + "c means you need " + c + " more to make up for it." }],
      steps: [a + " + ? − " + c + " = " + t + ".", "? = " + t + " − " + a + " + " + c + " = <b>" + miss + "</b>", "Check: " + a + " + " + miss + " − " + c + " = " + t + " ✓"]
    };
  });

  add("U4L6-spicy-odd", "L6", "spicy", function () {
    var a = R.int(2, 6), c = R.int(2, 6), e = R.int(1, 5);
    var target = join([[a + c, "m"], [e, "n"]]);
    var good = [a + "m + " + term(e, "n") + " + " + c + "m", c + "m + " + a + "m + " + term(e, "n"), term(e, "n") + " + " + (a + c) + "m"];
    var odd = (a + c) + "mn";
    var opts = R.shuffle(good.concat([odd]));
    return {
      text: "Three of these simplify to <b>" + target + "</b>. Which one does NOT?",
      answer: odd, type: "choice", options: opts, maxTries: 2,
      steps: ["m and n are different letters, so they can't combine into one term.", "<b>" + odd + "</b> is one term (m times n). It is not " + target + "."]
    };
  });

  // =====================================================================
  // L7 — Adding binomials (C2.1)
  // =====================================================================
  function binom(k, c, v) { return "(" + join([[k, v || "x"], [c, ""]]) + ")"; }

  add("U4L7-mild-add", "L7", "mild", function () {
    var a = R.int(1, 7), c = R.int(1, 9), d = R.int(1, 7), e = nz(-9, 9);
    return {
      text: "Add <b>" + binom(a, c) + " + " + binom(d, e) + "</b>. Fill in: ___x + ___",
      parts: [
        { label: "Number in front of x", answer: a + d, type: "number" },
        { label: "Number on its own", answer: c + e, type: "number", zeroOk: true, mistakes: e < 0 ? [{ answer: c - e, message: "Keep the sign: it's " + s(e) + "." }] : [] }
      ],
      steps: ["x-terms: " + a + " + " + d + " = " + (a + d) + ". Numbers: " + c + " + " + b(e) + " = " + s(c + e) + ".",
        "= " + join([[a + d, "x"], [c + e, ""]]) + ". Numbers: <b>" + (a + d) + "</b> and <b>" + s(c + e) + "</b>."]
    };
  });

  add("U4L7-mild-triangle", "L7", "mild", function () {
    var s1 = [R.int(1, 5), R.int(1, 8)], s2 = [R.int(1, 5), R.int(1, 8)], s3 = [R.int(1, 5), R.int(1, 8)];
    var X = s1[0] + s2[0] + s3[0], C = s1[1] + s2[1] + s3[1];
    return {
      text: "A triangle-shaped platform in Pixel Run has sides " + binom(s1[0], s1[1]) + ", " + binom(s2[0], s2[1]) + " and " + binom(s3[0], s3[1]) + ". Write the perimeter: ___x + ___",
      parts: [{ label: "Number in front of x", answer: X, type: "number" }, { label: "Number on its own", answer: C, type: "number" }],
      steps: ["Perimeter = add all three sides.", "x-terms: " + s1[0] + " + " + s2[0] + " + " + s3[0] + " = " + X + ". Numbers: " + s1[1] + " + " + s2[1] + " + " + s3[1] + " = " + C + ".",
        "Perimeter = <b>" + X + "</b>x + <b>" + C + "</b>"]
    };
  });

  add("U4L7-mild-choice", "L7", "mild", function () {
    var a = R.int(2, 6), c = R.int(2, 9), d = R.int(1, 6), e = R.int(1, 9);
    var ans = join([[a + d, "x"], [c - e, ""]]);
    var opts = R.shuffle(Array.from(new Set([ans, join([[a + d, "x"], [c + e, ""]]), join([[a + d + c - e, "x"]]), join([[a + d, "x"], [e - c, ""]])])));
    return {
      text: "Add <b>" + binom(a, c) + " + " + binom(d, -e) + "</b>.",
      answer: ans, type: "choice", options: opts, maxTries: 2,
      steps: ["x-terms: " + a + " + " + d + " = " + (a + d) + ". Numbers: " + c + " − " + e + " = " + s(c - e) + ".", "= <b>" + ans + "</b>"]
    };
  });

  add("U4L7-med-rect", "L7", "medium", function () {
    var L = [R.int(2, 6), R.int(1, 9)], W = [R.int(1, 4), nz(-5, 6)];
    var X = 2 * L[0] + 2 * W[0], C = 2 * L[1] + 2 * W[1];
    return {
      text: "A rectangle-shaped level is " + binom(L[0], L[1]) + " long and " + binom(W[0], W[1]) + " wide. Write the perimeter: ___x + ___",
      parts: [{ label: "Number in front of x", answer: X, type: "number", mistakes: [{ answer: L[0] + W[0], message: "A rectangle has 4 sides: two lengths and two widths." }] },
        { label: "Number on its own", answer: C, type: "number", zeroOk: true, mistakes: [{ answer: L[1] + W[1], message: "Count each side twice: 2 lengths and 2 widths." }] }],
      steps: ["Perimeter = 2 lengths + 2 widths = " + binom(L[0], L[1]) + " + " + binom(L[0], L[1]) + " + " + binom(W[0], W[1]) + " + " + binom(W[0], W[1]) + ".",
        "x-terms: " + L[0] + " + " + L[0] + " + " + W[0] + " + " + W[0] + " = " + X + ". Numbers: " + L[1] + " + " + L[1] + " + " + b(W[1]) + " + " + b(W[1]) + " = " + s(C) + ".",
        "= " + join([[X, "x"], [C, ""]]) + ". Numbers: <b>" + X + "</b> and <b>" + s(C) + "</b>."]
    };
  });

  add("U4L7-med-three", "L7", "medium", function () {
    var t = [[R.int(1, 6), nz(-8, 8)], [R.int(1, 6), nz(-8, 8)], [nz(-4, 5), R.int(1, 9)]];
    var X = t[0][0] + t[1][0] + t[2][0], C = t[0][1] + t[1][1] + t[2][1];
    if (X === 0) { t[2][0] = 2; X = t[0][0] + t[1][0] + 2; }
    return {
      text: "Add <b>" + binom(t[0][0], t[0][1]) + " + " + binom(t[1][0], t[1][1]) + " + " + binom(t[2][0], t[2][1]) + "</b>. Fill in: ___x + ___",
      parts: [{ label: "Number in front of x", answer: X, type: "number" }, { label: "Number on its own", answer: C, type: "number", zeroOk: true }],
      steps: ["x-terms: " + t.map(function (p) { return b(p[0]); }).join(" + ") + " = " + s(X) + ".",
        "Numbers: " + t.map(function (p) { return b(p[1]); }).join(" + ") + " = " + s(C) + ".",
        "= " + join([[X, "x"], [C, ""]]) + ". Numbers: <b>" + s(X) + "</b> and <b>" + s(C) + "</b>."]
    };
  });

  add("U4L7-med-value", "L7", "medium", function () {
    var a = R.int(1, 6), c = R.int(1, 9), d = R.int(1, 6), x = R.int(2, 10);
    var e = until(function () { return nz(-6, 9); }, function (v) { return d * x + v > 0; });
    var X = a + d, C = c + e, ans = X * x + C;
    return {
      text: "Two parts of a level are " + binom(a, c) + " and " + binom(d, e) + " pixels long. Add them, then find the total length when x = " + x + ".",
      answer: ans, type: "number", unit: "pixels",
      steps: ["Add: " + join([[X, "x"], [C, ""]]) + ".", X + "(" + x + ") + " + b(C) + " = " + (X * x) + " + " + b(C) + " = <b>" + s(ans) + "</b>"]
    };
  });

  add("U4L7-spicy-missing", "L7", "spicy", function () {
    var a = R.int(1, 6), c = nz(-8, 9), d = R.int(1, 6), e = nz(-8, 9);
    var X = a + d, C = c + e;
    return {
      text: binom(a, c) + " + ( ___x + ___ ) = <b>" + join([[X, "x"], [C, ""]]) + "</b>. Find the missing binomial.",
      parts: [{ label: "Number in front of x", answer: d, type: "number" },
        { label: "Number on its own", answer: e, type: "number", mistakes: [{ answer: C + c, message: "Take " + b(c) + " away from " + s(C) + ": " + s(C) + " − " + b(c) + "." }] }],
      steps: ["x-terms: " + X + " − " + a + " = " + d + ".", "Numbers: " + s(C) + " − " + b(c) + " = " + s(e) + ".",
        "Missing binomial: " + binom(d, e) + ". Numbers: <b>" + d + "</b> and <b>" + s(e) + "</b>."]
    };
  });

  add("U4L7-spicy-perimeter-x", "L7", "spicy", function () {
    var s1 = [R.int(1, 4), R.int(1, 9)], s2 = [R.int(1, 4), nz(-5, 9)], s3 = [R.int(1, 4), R.int(1, 9)], x = R.int(2, 12);
    var X = s1[0] + s2[0] + s3[0], C = s1[1] + s2[1] + s3[1], P = X * x + C;
    if (s2[0] * x + s2[1] <= 0) s2[1] = R.int(1, 9), C = s1[1] + s2[1] + s3[1], P = X * x + C;
    return {
      text: "A triangle has sides " + binom(s1[0], s1[1]) + ", " + binom(s2[0], s2[1]) + " and " + binom(s3[0], s3[1]) + ". Its perimeter is <b>" + P + "</b>. Find x.",
      answer: x, type: "number",
      steps: ["Add the sides: " + join([[X, "x"], [C, ""]]) + " = " + P + ".",
        "Subtract " + b(C) + ": " + X + "x = " + s(P - C) + ".", "Divide by " + X + ": x = <b>" + x + "</b>"]
    };
  });

  add("U4L7-spicy-negs", "L7", "spicy", function () {
    var a = R.int(2, 7), c = -R.int(1, 9), d = -R.int(1, a - 1), e = R.int(1, 9);
    var X = a + d, C = c + e;
    return {
      text: "Add <b>" + binom(a, c) + " + " + binom(d, e) + "</b>. Fill in: ___x + ___ (numbers can be negative).",
      parts: [{ label: "Number in front of x", answer: X, type: "number", mistakes: [{ answer: a - d, message: "Keep the sign: " + a + " + " + b(d) + "." }] },
        { label: "Number on its own", answer: C, type: "number", zeroOk: true }],
      steps: ["x-terms: " + a + " + " + b(d) + " = " + s(X) + ". Numbers: " + b(c) + " + " + e + " = " + s(C) + ".",
        "= " + join([[X, "x"], [C, ""]]) + ". Numbers: <b>" + s(X) + "</b> and <b>" + s(C) + "</b>."]
    };
  });

  // =====================================================================
  // L8 — Solving equations (C2.3)
  // =====================================================================
  add("U4L8-mild-one", "L8", "mild", function () {
    var x = R.int(2, 30), k = R.int(2, 25), mult = R.int(0, 1) === 1, a = R.int(2, 9);
    var text = mult ? a + "x = " + (a * x) : "x + " + k + " = " + (x + k);
    return {
      text: "Solve <b>" + text + "</b>.",
      answer: x, type: "number",
      mistakes: mult ? [{ answer: a * x * a, message: "Undo × " + a + " by dividing." }] : [{ answer: x + 2 * k, message: "Undo + " + k + " by subtracting." }],
      steps: mult ? ["Divide both sides by " + a + ".", "x = " + (a * x) + " ÷ " + a + " = <b>" + x + "</b>"] :
        ["Subtract " + k + " from both sides.", "x = " + (x + k) + " − " + k + " = <b>" + x + "</b>"]
    };
  });

  add("U4L8-mild-two", "L8", "mild", function () {
    var x = R.int(2, 15), a = R.int(2, 9), c = R.int(1, 20), rhs = a * x + c;
    return {
      text: "Solve <b>" + a + "p + " + c + " = " + rhs + "</b>.",
      answer: x, type: "number",
      mistakes: [{ answer: F.roundTo((rhs + c) / a, 2), message: "Undo + " + c + " by subtracting " + c + "." }, { answer: F.roundTo(rhs / a - c, 2), message: "Undo in reverse order: subtract " + c + " first, then divide." }],
      steps: ["Subtract " + c + ": " + a + "p = " + (rhs - c) + ".", "Divide by " + a + ": p = <b>" + x + "</b>", "Check: " + a + "(" + x + ") + " + c + " = " + rhs + " ✓"]
    };
  });

  add("U4L8-mild-check", "L8", "mild", function () {
    var x = R.int(2, 12), a = R.int(2, 8), c = R.int(1, 15), rhs = a * x + c, yes = R.int(0, 1) === 1;
    var tryX = yes ? x : x + R.pick([-1, 1]), got = a * tryX + c, ans = yes ? "Yes" : "No";
    return {
      text: "Is <b>x = " + tryX + "</b> a solution of " + a + "x + " + c + " = " + rhs + "?",
      answer: ans, type: "choice", options: ["Yes", "No"], maxTries: 1,
      steps: ["Put it in: " + a + "(" + tryX + ") + " + c + " = " + got + ".", got + (yes ? " = " : " ≠ ") + rhs + ", so <b>" + ans + "</b>."]
    };
  });

  add("U4L8-med-neg", "L8", "medium", function () {
    var x = -R.int(1, 12), a = R.int(2, 9), c = R.int(1, 30), rhs = a * x + c;
    return {
      text: "Solve <b>" + a + "x + " + c + " = " + s(rhs) + "</b>.",
      answer: x, type: "number",
      mistakes: [{ answer: -x, message: "Check the sign: " + s(rhs) + " − " + c + " is " + s(rhs - c) + "." }],
      steps: ["Subtract " + c + ": " + a + "x = " + s(rhs) + " − " + c + " = " + s(rhs - c) + ".", "Divide by " + a + ": x = <b>" + s(x) + "</b>"]
    };
  });

  add("U4L8-med-kminus", "L8", "medium", function () {
    var x = R.int(2, 12), a = R.int(2, 7), k = a * x + R.int(1, 30), rhs = k - a * x;
    return {
      text: "Solve <b>" + k + " − " + a + "x = " + rhs + "</b>.",
      answer: x, type: "number",
      mistakes: [{ answer: -x, message: k + " − " + rhs + " = " + (k - rhs) + ", and that's " + a + "x." }],
      steps: ["Subtract " + k + " from both sides: −" + a + "x = " + rhs + " − " + k + " = " + s(rhs - k) + ".", "Divide by −" + a + ": x = <b>" + x + "</b>"]
    };
  });

  add("U4L8-med-divide", "L8", "medium", function () {
    var d = R.int(2, 6), q = R.int(2, 10), x = d * q, c = R.int(1, 15), rhs = q + c;
    return {
      text: "Solve <b>x/" + d + " + " + c + " = " + rhs + "</b>.",
      answer: x, type: "number",
      mistakes: [{ answer: q, message: "That's x/" + d + ". Multiply by " + d + " to get x." }],
      steps: ["Subtract " + c + ": x/" + d + " = " + q + ".", "Multiply by " + d + ": x = <b>" + x + "</b>"]
    };
  });

  add("U4L8-spicy-story", "L8", "spicy", function () {
    var T = R.pick([120, 150, 180, 200, 240]), c = R.int(3, 12), n = R.int(4, Math.floor((T - 10) / c)), L = T - c * n, name = who();
    return {
      text: name + "'s battery starts at <b>" + T + "</b> and loses <b>" + c + "</b> each round: " + T + " − " + c + "n. After how many rounds is it at <b>" + L + "</b>?",
      answer: n, type: "number", unit: "rounds",
      steps: ["Equation: " + T + " − " + c + "n = " + L + ".", "Subtract " + T + ": −" + c + "n = " + s(L - T) + ".", "Divide by −" + c + ": n = <b>" + n + "</b>"]
    };
  });

  add("U4L8-spicy-half", "L8", "spicy", function () {
    var q = R.int(2, 12), x = 2 * q, c = R.int(1, 20), minus = R.int(0, 1) === 1, rhs = minus ? q - c : q + c;
    return {
      text: "Solve <b>½x " + (minus ? "− " : "+ ") + c + " = " + s(rhs) + "</b>.",
      answer: x, type: "number",
      mistakes: [{ answer: q, message: "That's ½x. Double it to get x." }],
      steps: [(minus ? "Add " : "Subtract ") + c + ": ½x = " + q + ".", "Multiply by 2: x = <b>" + x + "</b>"]
    };
  });

  add("U4L8-spicy-negcoef", "L8", "spicy", function () {
    var x = nz(-9, 9), a = R.int(2, 8), c = R.int(1, 25), rhs = -a * x + c;
    return {
      text: "Solve <b>−" + a + "x + " + c + " = " + s(rhs) + "</b>.",
      answer: x, type: "number",
      mistakes: [{ answer: -x, message: "Dividing by −" + a + " changes the sign." }],
      steps: ["Subtract " + c + ": −" + a + "x = " + s(rhs - c) + ".", "Divide by −" + a + ": x = <b>" + s(x) + "</b>", "Check: −" + a + "(" + s(x) + ") + " + c + " = " + s(rhs) + " ✓"]
    };
  });

  // =====================================================================
  // L9 — Multi-term equations (C2.3)
  // =====================================================================
  add("U4L9-mild-combine", "L9", "mild", function () {
    var a = R.int(1, 6), c = R.int(1, 6), k = R.int(1, 20), x = R.int(2, 12), rhs = (a + c) * x + k;
    return {
      text: "Solve <b>" + term(a, "x") + " + " + term(c, "x") + " + " + k + " = " + rhs + "</b>.",
      answer: x, type: "number",
      mistakes: [{ answer: F.roundTo((rhs - k) / Math.max(a, c), 2), message: "Combine the x-terms first: " + a + "x + " + c + "x = " + (a + c) + "x." }],
      steps: ["Combine: " + (a + c) + "x + " + k + " = " + rhs + ".", "Subtract " + k + ": " + (a + c) + "x = " + (rhs - k) + ".", "Divide by " + (a + c) + ": x = <b>" + x + "</b>"]
    };
  });

  add("U4L9-mild-both", "L9", "mild", function () {
    var c = R.int(1, 5), a = c + R.int(1, 5), n = R.int(1, 12), k1 = R.int(1, 20), k2 = k1 + (a - c) * n;
    return {
      text: "Solve <b>" + term(a, "n") + " + " + k1 + " = " + term(c, "n") + " + " + k2 + "</b>.",
      answer: n, type: "number",
      steps: ["Take " + term(c, "n") + " from both sides: " + term(a - c, "n") + " + " + k1 + " = " + k2 + ".",
        "Subtract " + k1 + ": " + term(a - c, "n") + " = " + (k2 - k1) + ".", "Divide by " + (a - c) + ": n = <b>" + n + "</b>",
        "Check: " + a + "(" + n + ") + " + k1 + " = " + (a * n + k1) + " and " + c + "(" + n + ") + " + k2 + " = " + (c * n + k2) + " ✓"]
    };
  });

  add("U4L9-mild-plans", "L9", "mild", function () {
    var r1 = R.int(2, 5), r2 = r1 + R.int(1, 4), n = R.int(3, 15), f2 = R.int(0, 10), f1 = f2 + (r2 - r1) * n;
    return {
      text: "Two Pixel Run passes: <b>Basic</b> costs $" + f1 + " plus $" + r1 + " a level pack. <b>Pro</b> costs $" + f2 + " plus $" + r2 + " a level pack. For how many packs do they cost the same?",
      answer: n, type: "number", unit: "packs",
      steps: ["Equation: " + f1 + " + " + r1 + "n = " + f2 + " + " + r2 + "n.", "Take " + r1 + "n from both sides: " + f1 + " = " + f2 + " + " + (r2 - r1) + "n.",
        "Subtract " + f2 + ": " + (f1 - f2) + " = " + (r2 - r1) + "n, so n = <b>" + n + "</b>"]
    };
  });

  add("U4L9-med-neg", "L9", "medium", function () {
    var c = R.int(1, 5), a = c + R.int(1, 5), x = -R.int(1, 9), k1 = R.int(1, 25), k2 = k1 + (a - c) * x;
    return {
      text: "Solve <b>" + term(a, "x") + " + " + k1 + " = " + term(c, "x") + (k2 < 0 ? " − " + (-k2) : " + " + k2) + "</b>.",
      answer: x, type: "number",
      mistakes: [{ answer: -x, message: "Check the sign: " + s(k2) + " − " + k1 + " = " + s(k2 - k1) + "." }],
      steps: ["Take " + term(c, "x") + " from both sides: " + term(a - c, "x") + " + " + k1 + " = " + s(k2) + ".",
        "Subtract " + k1 + ": " + term(a - c, "x") + " = " + s(k2 - k1) + ".", "Divide by " + (a - c) + ": x = <b>" + s(x) + "</b>"]
    };
  });

  add("U4L9-med-combine-both", "L9", "medium", function () {
    var a = R.int(2, 5), a2 = R.int(1, 4), c = R.int(1, 4), x = R.int(2, 10), k1 = R.int(1, 15);
    var L = a + a2, k2 = k1 + (L - c) * x;
    return {
      text: "Solve <b>" + a + "x + " + k1 + " + " + term(a2, "x") + " = " + term(c, "x") + " + " + k2 + "</b>.",
      answer: x, type: "number",
      steps: ["Combine on the left: " + L + "x + " + k1 + " = " + term(c, "x") + " + " + k2 + ".",
        "Take " + term(c, "x") + " from both sides: " + term(L - c, "x") + " + " + k1 + " = " + k2 + ".",
        "Subtract " + k1 + ": " + term(L - c, "x") + " = " + (k2 - k1) + ". x = <b>" + x + "</b>"]
    };
  });

  add("U4L9-med-plan-cost", "L9", "medium", function () {
    var r1 = R.int(2, 5), r2 = r1 + R.int(1, 4), n = R.int(3, 12), f2 = R.int(0, 10), f1 = f2 + (r2 - r1) * n, cost = f1 + r1 * n;
    return {
      text: "<b>Basic</b> costs $" + f1 + " + $" + r1 + " a pack. <b>Pro</b> costs $" + f2 + " + $" + r2 + " a pack. When they cost the same, what is that cost?",
      answer: cost, type: "money",
      mistakes: [{ answer: n, message: "That's the number of packs. Now put it back in to find the cost." }],
      steps: [f1 + " + " + r1 + "n = " + f2 + " + " + r2 + "n → " + (f1 - f2) + " = " + term(r2 - r1, "n") + " → n = " + n + ".",
        "Cost: " + f1 + " + " + r1 + "(" + n + ") = " + cost + " (check Pro: " + f2 + " + " + r2 + "(" + n + ") = " + (f2 + r2 * n) + " ✓).", "Both cost <b>" + F.money(cost) + "</b>."]
    };
  });

  add("U4L9-spicy-solutions", "L9", "spicy", function () {
    var a = R.int(2, 6), k = R.int(1, 15), kind = R.pick(["one", "none", "all"]), c, k2;
    if (kind === "one") { c = until(function () { return R.int(1, 6); }, function (v) { return v !== a; }); k2 = R.int(1, 20); }
    else { c = a; k2 = kind === "all" ? k : until(function () { return R.int(1, 20); }, function (v) { return v !== k; }); }
    var ans = { one: "One solution", none: "No solution", all: "Every number works" }[kind];
    return {
      text: "How many solutions does <b>" + term(a, "x") + " + " + k + " = " + term(c, "x") + " + " + k2 + "</b> have?",
      answer: ans, type: "choice", options: ["One solution", "No solution", "Every number works"], maxTries: 1,
      steps: [kind === "one" ? "The x-terms are different (" + a + "x and " + c + "x), so you can solve for one value of x." :
        "Take " + term(a, "x") + " from both sides: " + k + " = " + k2 + (kind === "all" ? ", which is always true." : ", which is never true."),
        "<b>" + ans + "</b>."]
    };
  });

  add("U4L9-spicy-decimal", "L9", "spicy", function () {
    var n = R.int(2, 12) * 2, k1 = R.int(1, 15), k2 = k1 + n;
    return {
      text: "Solve <b>2.5n + " + k1 + " = 1.5n + " + k2 + "</b>.",
      answer: n, type: "number",
      steps: ["Take 1.5n from both sides: n + " + k1 + " = " + k2 + ".", "Subtract " + k1 + ": n = <b>" + n + "</b>",
        "Check: 2.5(" + n + ") + " + k1 + " = " + s(2.5 * n + k1) + " and 1.5(" + n + ") + " + k2 + " = " + s(1.5 * n + k2) + " ✓"]
    };
  });

  add("U4L9-spicy-shapes", "L9", "spicy", function () {
    // triangle with three equal sides (a x + c1) and a square with sides (s x + k): 3a x + 3c1 = 4s x + 4k
    var v = until(function () { return { a: R.int(2, 5), c1: R.int(1, 9), s: R.int(1, 3), x: R.int(2, 12) }; },
      function (v) { var d = 3 * v.a - 4 * v.s; if (d <= 0) return false; var k = (d * v.x + 3 * v.c1) / 4; return Number.isInteger(k) && k > 0; });
    var k = ((3 * v.a - 4 * v.s) * v.x + 3 * v.c1) / 4, L = 3 * v.a, Q = 4 * v.s;
    return {
      text: "A triangle with three equal sides of " + binom(v.a, v.c1) + " has the same perimeter as a square with sides of " + binom(v.s, k) + ". Find x.",
      answer: v.x, type: "number",
      steps: ["Triangle: 3 × " + binom(v.a, v.c1) + " = " + join([[L, "x"], [3 * v.c1, ""]]) + ". Square: 4 × " + binom(v.s, k) + " = " + join([[Q, "x"], [4 * k, ""]]) + ".",
        "Take " + term(Q, "x") + " from both sides: " + join([[L - Q, "x"], [3 * v.c1, ""]]) + " = " + (4 * k) + ".",
        "Subtract " + (3 * v.c1) + ": " + (L - Q === 1 ? "x = <b>" + v.x + "</b>" : term(L - Q, "x") + " = " + (4 * k - 3 * v.c1) + ". Divide by " + (L - Q) + ": x = <b>" + v.x + "</b>")]
    };
  });

  // =====================================================================
  // L10 — Inequalities (C2.4)
  // =====================================================================
  var FLIP = { ">": "<", "<": ">", "≥": "≤", "≤": "≥" };
  var LOOSE = { ">": "≥", "<": "≤", "≥": ">", "≤": "<" };
  function ineqOpts(v, op, extra) {
    var ans = "x " + op + " " + s(v);
    var set = [ans, "x " + FLIP[op] + " " + s(v), "x " + LOOSE[op] + " " + s(v)];
    if (extra !== undefined && extra !== v) set.push("x " + op + " " + s(extra));
    else set.push("x " + FLIP[LOOSE[op]] + " " + s(v));
    return { ans: ans, opts: R.shuffle(Array.from(new Set(set))) };
  }

  add("U4L10-mild-solve", "L10", "mild", function () {
    var a = R.int(2, 8), x = R.int(1, 12), k = R.int(1, 20), op = R.pick([">", "<", "≥", "≤"]), rhs = a * x + k;
    var o = ineqOpts(x, op, F.roundTo((rhs + k) / a, 2));
    return {
      text: "Solve <b>" + a + "x + " + k + " " + lt(op) + " " + rhs + "</b>.",
      answer: o.ans, type: "choice", options: o.opts, maxTries: 2,
      steps: ["Solve it like an equation: subtract " + k + ": " + a + "x " + lt(op) + " " + (rhs - k) + ".",
        "Divide by " + a + " (positive, so no flip): <b>" + lt(o.ans) + "</b>"]
    };
  });

  add("U4L10-mild-graph", "L10", "mild", function () {
    var v = nz(-9, 15), op = R.pick([">", "<", "≥", "≤"]);
    var closed = op === "≥" || op === "≤", right = op === ">" || op === "≥";
    var ans = (closed ? "Closed" : "Open") + " dot at " + s(v) + ", arrow " + (right ? "right" : "left");
    var opts = ["Closed dot at " + s(v) + ", arrow right", "Open dot at " + s(v) + ", arrow right", "Closed dot at " + s(v) + ", arrow left", "Open dot at " + s(v) + ", arrow left"];
    return {
      text: "How do you graph <b>x " + lt(op) + " " + s(v) + "</b> on a number line?",
      answer: ans, type: "choice", options: opts, maxTries: 2,
      steps: [(closed ? "≤ or ≥ includes " + s(v) + ": closed dot." : lt("< or > leaves " + s(v) + " out: open dot.")),
        (right ? "Greater than: arrow right." : "Less than: arrow left.") + " <b>" + ans + "</b>"]
    };
  });

  add("U4L10-mild-test", "L10", "mild", function () {
    var a = R.int(2, 6), k = R.int(1, 12), x0 = R.int(2, 10), op = R.pick(["≥", ">"]), T = a * x0 + k;
    var tryX = x0 + R.pick([-1, 0, 0, 1]), got = a * tryX + k;
    var yes = op === "≥" ? got >= T : got > T, ans = yes ? "Yes" : "No";
    return {
      text: "Is <b>x = " + tryX + "</b> a solution of " + a + "x + " + k + " " + op + " " + T + "?",
      answer: ans, type: "choice", options: ["Yes", "No"], maxTries: 1,
      steps: ["Put it in: " + a + "(" + tryX + ") + " + k + " = " + got + ".", "Is " + got + " " + op + " " + T + "? <b>" + ans + "</b>" +
        (got === T ? (op === "≥" ? " (equal counts for ≥)." : " (equal is not MORE than).") : ".")]
    };
  });

  add("U4L10-med-smallest", "L10", "medium", function () {
    var a = R.int(3, 9), k = R.int(1, 30), T = a * R.int(4, 15) + k + R.int(-2, 2), q = (T - k) / a, ans = Math.ceil(q - 1e-9);
    return {
      text: "What is the <b>smallest whole number</b> n that makes <b>" + a + "n + " + k + " ≥ " + T + "</b> true?",
      answer: ans, type: "number",
      mistakes: ans - 1 >= 0 ? [{ answer: ans - 1, message: "Check it: " + a + "(" + (ans - 1) + ") + " + k + " = " + (a * (ans - 1) + k) + ", which is less than " + T + "." }] : [],
      steps: ["Subtract " + k + ": " + a + "n ≥ " + (T - k) + ". Divide by " + a + ": n ≥ " + s(F.roundTo(q, 2)) + (Number.isInteger(q) ? "" : "…") + ".",
        "Smallest whole number: <b>" + ans + "</b>. Check: " + a + "(" + ans + ") + " + k + " = " + (a * ans + k) + " ≥ " + T + " ✓"]
    };
  });

  add("U4L10-med-flip", "L10", "medium", function () {
    var a = R.int(2, 7), v = nz(-8, 8), op = R.pick([">", "<", "≥", "≤"]), c = -a * v, fl = FLIP[op];
    var ans = "x " + fl + " " + s(v), opts = R.shuffle(Array.from(new Set([ans, "x " + op + " " + s(v), "x " + fl + " " + s(-v), "x " + op + " " + s(-v)])));
    return {
      text: "Solve <b>−" + a + "x " + lt(op) + " " + s(c) + "</b>.",
      answer: ans, type: "choice", options: opts, maxTries: 2,
      steps: ["Divide both sides by −" + a + ": " + s(c) + " ÷ (−" + a + ") = " + s(v) + ".",
        "Dividing by a negative: FLIP the sign. <b>" + lt(ans) + "</b>"]
    };
  });

  add("U4L10-med-at-most", "L10", "medium", function () {
    var k = R.int(5, 20), r = R.int(3, 9), n0 = R.int(4, 15), T = k + r * n0 + R.int(0, r - 1), name = who();
    return {
      text: name + " has <b>$" + T + "</b> for the arcade. Entry is <b>$" + k + "</b> and each game is <b>$" + r + "</b>. " + name + " can spend at most $" + T + ". What is the greatest number of games?",
      answer: n0, type: "number", unit: "games",
      mistakes: [{ answer: n0 + 1, message: (n0 + 1) + " games would cost $" + (k + r * (n0 + 1)) + ". Round DOWN for “at most”." }],
      steps: ["Inequality: " + k + " + " + r + "n ≤ " + T + ".", "Subtract " + k + ": " + r + "n ≤ " + (T - k) + ". Divide by " + r + ": n ≤ " + s(F.roundTo((T - k) / r, 2)) + ".",
        "Greatest whole number: <b>" + n0 + "</b> (cost $" + (k + r * n0) + ")."]
    };
  });

  add("U4L10-spicy-flip2", "L10", "spicy", function () {
    var a = R.int(2, 6), v = nz(-7, 7), k = R.int(1, 20), op = R.pick(["≥", "≤", ">", "<"]), c = -a * v + k, fl = FLIP[op];
    var ans = "x " + fl + " " + s(v), opts = R.shuffle(Array.from(new Set([ans, "x " + op + " " + s(v), "x " + fl + " " + s(-v), "x " + LOOSE[fl] + " " + s(v)])));
    return {
      text: "Solve <b>−" + a + "x + " + k + " " + lt(op) + " " + s(c) + "</b>.",
      answer: ans, type: "choice", options: opts, maxTries: 2,
      steps: ["Subtract " + k + ": −" + a + "x " + lt(op) + " " + s(c - k) + ".",
        "Divide by −" + a + " and FLIP: x " + lt(fl) + " " + s(v) + ". Answer: <b>" + lt(ans) + "</b>"]
    };
  });

  add("U4L10-spicy-at-least", "L10", "spicy", function () {
    var r = R.int(4, 12), k = R.int(5, 40), T = k + r * R.int(5, 20) + R.pick([0, R.int(1, r - 1)]), q = (T - k) / r, ans = Math.ceil(q - 1e-9), name = who();
    return {
      text: name + " has <b>" + k + " XP</b> and earns <b>" + r + " XP</b> each level. The boss door opens at <b>at least " + T + " XP</b>. What is the fewest levels " + name + " must finish?",
      answer: ans, type: "number", unit: "levels",
      mistakes: ans > 1 ? [{ answer: ans - 1, message: "After " + (ans - 1) + " levels " + name + " has " + (k + r * (ans - 1)) + " XP. Not enough: round UP." }] : [],
      steps: ["Inequality: " + k + " + " + r + "n ≥ " + T + ".", "Subtract " + k + ": " + r + "n ≥ " + (T - k) + ". Divide by " + r + ": n ≥ " + s(F.roundTo(q, 2)) + (Number.isInteger(q) ? "" : "…") + ".",
        "Fewest whole levels: <b>" + ans + "</b> (" + (k + r * ans) + " XP)."]
    };
  });

  add("U4L10-spicy-both", "L10", "spicy", function () {
    var c = R.int(1, 5), a = c + R.int(1, 5), v = nz(-6, 10), k1 = R.int(1, 15), k2 = (a - c) * v - k1, op = R.pick([">", "<", "≥", "≤"]);
    var o = ineqOpts(v, op, -v);
    return {
      text: "Solve <b>" + term(a, "x") + " − " + k1 + " " + lt(op) + " " + term(c, "x") + (k2 < 0 ? " − " + (-k2) : " + " + k2) + "</b>.",
      answer: o.ans, type: "choice", options: o.opts, maxTries: 2,
      steps: ["Take " + term(c, "x") + " from both sides: " + term(a - c, "x") + " − " + k1 + " " + lt(op) + " " + s(k2) + ".",
        "Add " + k1 + ": " + term(a - c, "x") + " " + lt(op) + " " + s(k2 + k1) + "." + (a - c > 1 ? " Divide by " + (a - c) + " (positive, no flip)." : "") + " Answer: <b>" + lt(o.ans) + "</b>"]
    };
  });

  // =====================================================================
  // L11 — Coding with data (C3.1)
  // =====================================================================
  function data(n, lo, hi) { var out = []; for (var i = 0; i < n; i++) out.push(R.int(lo, hi)); return out; }
  var LISTS = ["pts", "scores", "times", "coins", "jumps"];

  add("U4L11-mild-len", "L11", "mild", function () {
    var d = data(R.int(4, 9), 1, 30), v = R.pick(LISTS);
    return {
      text: "What does this code print?" + code([v + " = " + pyList(d), "print(len(" + v + "))"]),
      answer: d.length, type: "number",
      mistakes: [{ answer: sum(d), message: "len counts how many values. sum adds them." }],
      steps: ["len counts the values in the list: " + d.join(", ") + ".", "There are <b>" + d.length + "</b>."]
    };
  });

  add("U4L11-mild-sum", "L11", "mild", function () {
    var d = data(R.int(4, 6), 1, 20), v = R.pick(LISTS);
    return {
      text: "What does this code print?" + code([v + " = " + pyList(d), "print(sum(" + v + "))"]),
      answer: sum(d), type: "number",
      mistakes: [{ answer: d.length, message: "That's len. sum adds the values." }],
      steps: ["sum adds every value: " + d.join(" + ") + ".", "= <b>" + sum(d) + "</b>"]
    };
  });

  add("U4L11-mild-maxmin", "L11", "mild", function () {
    var d = until(function () { return data(R.int(5, 8), 1, 50); }, function (d) { return new Set(d).size === d.length; }), v = R.pick(LISTS), big = R.int(0, 1) === 1;
    var f = big ? "max" : "min", ans = big ? Math.max.apply(null, d) : Math.min.apply(null, d);
    return {
      text: "What does this code print?" + code([v + " = " + pyList(d), "print(" + f + "(" + v + "))"]),
      answer: ans, type: "number",
      mistakes: [{ answer: big ? Math.min.apply(null, d) : Math.max.apply(null, d), message: f + " finds the " + (big ? "largest" : "smallest") + " value." }],
      steps: [f + " finds the " + (big ? "largest" : "smallest") + " value in " + d.join(", ") + ".", "<b>" + ans + "</b>"]
    };
  });

  add("U4L11-med-range", "L11", "medium", function () {
    var d = data(R.int(5, 8), 2, 60), v = R.pick(LISTS), mx = Math.max.apply(null, d), mn = Math.min.apply(null, d);
    if (mx === mn) d[0] = mn + 5, mx = Math.max.apply(null, d);
    return {
      text: "What does this code print?" + code([v + " = " + pyList(d), "print(max(" + v + ") - min(" + v + "))"]),
      answer: mx - mn, type: "number",
      steps: ["max = " + mx + ", min = " + mn + ".", mx + " − " + mn + " = <b>" + (mx - mn) + "</b> (the range)."]
    };
  });

  add("U4L11-med-mean", "L11", "medium", function () {
    var n = R.int(4, 6), d = until(function () { return data(n, 2, 30); }, function (d) { return sum(d) % n === 0; }), v = R.pick(LISTS), m = sum(d) / n;
    return {
      text: "What does this code print?" + code([v + " = " + pyList(d), "print(sum(" + v + ") / len(" + v + "))"]),
      answer: m, type: "number",
      mistakes: [{ answer: sum(d), message: "That's just the sum. Divide by len." }],
      steps: ["sum = " + d.join(" + ") + " = " + sum(d) + ". len = " + n + ".", sum(d) + " ÷ " + n + " = " + m + ". Python prints <b>" + m + "</b>.0 (the mean)."]
    };
  });

  add("U4L11-med-count", "L11", "medium", function () {
    var d = data(R.int(6, 8), 1, 30), v = R.pick(LISTS), T = R.int(8, 22), op = R.pick([">=", ">", "<"]);
    var ok = function (p) { return op === ">=" ? p >= T : op === ">" ? p > T : p < T; };
    var hits = d.filter(ok);
    if (hits.length === 0) { d[R.int(0, d.length - 1)] = op === "<" ? T - 3 : T + 3; hits = d.filter(ok); }
    var it = v.replace(/s$/, "");
    return {
      text: "What does this code print?" + code([v + " = " + pyList(d), "count = 0", "for " + it + " in " + v + ":", "    if " + it + " " + op + " " + T + ":", "        count = count + 1", "print(count)"]),
      answer: hits.length, type: "number",
      mistakes: [{ answer: sum(hits), message: "count goes up by 1 each time, not by the value." }],
      steps: ["Check each value against " + lt(op) + " " + T + ": " + hits.join(", ") + " pass.", "count goes up once for each: <b>" + hits.length + "</b>"]
    };
  });

  add("U4L11-spicy-total-if", "L11", "spicy", function () {
    var d = data(R.int(6, 8), 1, 25), v = R.pick(LISTS), T = R.int(8, 15), op = R.pick(["<", ">="]);
    var ok = function (p) { return op === "<" ? p < T : p >= T; };
    var hits = d.filter(ok);
    if (hits.length < 2) { d[0] = op === "<" ? 2 : T + 4; d[1] = op === "<" ? T - 1 : T; hits = d.filter(ok); }
    var it = v.replace(/s$/, "");
    return {
      text: "What does this code print?" + code([v + " = " + pyList(d), "total = 0", "for " + it + " in " + v + ":", "    if " + it + " " + op + " " + T + ":", "        total = total + " + it, "print(total)"]),
      answer: sum(hits), type: "number",
      mistakes: [{ answer: hits.length, message: "total adds the VALUE each time, not 1." }, { answer: sum(d), message: "Only add the values that pass the if." }],
      steps: ["Values that pass " + lt(op) + " " + T + ": " + hits.join(", ") + ".", "total = " + hits.join(" + ") + " = <b>" + sum(hits) + "</b>"]
    };
  });

  add("U4L11-spicy-which", "L11", "spicy", function () {
    var jobs = [["the mean", "sum(pts) / len(pts)"], ["the range", "max(pts) - min(pts)"], ["how many values", "len(pts)"], ["the total", "sum(pts)"]];
    var j = R.pick(jobs), d = data(6, 2, 40);
    return {
      text: "Pixie has <b>pts = " + pyList(d) + "</b>. Which line prints " + j[0] + "?",
      answer: "print(" + j[1] + ")", type: "choice", options: R.shuffle(jobs.map(function (x) { return "print(" + x[1] + ")"; })), maxTries: 2,
      steps: ["len = how many, sum = total, max − min = range, sum ÷ len = mean.", "For " + j[0] + ": <b>print(" + j[1] + ")</b>"]
    };
  });

  add("U4L11-spicy-sum-minus", "L11", "spicy", function () {
    var d = until(function () { return data(R.int(5, 7), 2, 30); }, function (d) { return new Set(d).size === d.length; }), mx = Math.max.apply(null, d), mn = Math.min.apply(null, d);
    return {
      text: "Pixie drops the best and worst scores. What does this code print?" + code(["pts = " + pyList(d), "print(sum(pts) - max(pts) - min(pts))"]),
      answer: sum(d) - mx - mn, type: "number",
      steps: ["sum = " + sum(d) + ", max = " + mx + ", min = " + mn + ".", sum(d) + " − " + mx + " − " + mn + " = <b>" + (sum(d) - mx - mn) + "</b>"]
    };
  });

  // =====================================================================
  // L12 — Altering code (C3.2)
  // =====================================================================
  add("U4L12-mild-change-value", "L12", "mild", function () {
    var d = data(R.int(5, 7), 1, 20), i = R.int(0, d.length - 1), nv = d[i] + R.pick([5, 10, -1 * Math.min(d[i] - 1, 4) || 3]);
    var d2 = d.slice(); d2[i] = nv;
    return {
      text: "This code prints " + sum(d) + "." + code(["pts = " + pyList(d), "print(sum(pts))"]) + "Pixie changes the " + d[i] + " to <b>" + nv + "</b>. What does it print now?",
      answer: sum(d2), type: "number",
      mistakes: [{ answer: sum(d), message: "The list changed, so the sum changes too." }],
      steps: ["The total changes by " + s(nv - d[i]) + ".", sum(d) + (nv > d[i] ? " + " + (nv - d[i]) : " − " + (d[i] - nv)) + " = <b>" + sum(d2) + "</b>"]
    };
  });

  add("U4L12-mild-change-if", "L12", "mild", function () {
    var T = R.int(10, 20), d = R.shuffle(data(R.int(4, 6), 1, 30).concat([T, T + R.int(1, 5)]));
    var before = d.filter(function (p) { return p >= T; }).length, after = d.filter(function (p) { return p > T; }).length;
    return {
      text: "This code prints " + before + "." + code(["pts = " + pyList(d), "count = 0", "for p in pts:", "    if p >= " + T + ":", "        count = count + 1", "print(count)"]) +
        "Pixie changes <b>&gt;= " + T + "</b> to <b>&gt; " + T + "</b>. What does it print now?",
      answer: after, type: "number",
      mistakes: [{ answer: before, message: "With > the value " + T + " itself no longer counts." }],
      steps: ["Now only values MORE than " + T + " count: " + d.filter(function (p) { return p > T; }).join(", ") + ".", "count = <b>" + after + "</b>"]
    };
  });

  add("U4L12-mild-which-line", "L12", "mild", function () {
    var T = R.pick([15, 20, 25, 30]);
    var ans = "if p >= " + T + ":";
    return {
      text: "This code counts scores of 10 or more." + code(["count = 0", "for p in pts:", "    if p >= 10:", "        count = count + 1", "print(count)"]) +
        "How should Pixie change the if line so it counts scores of <b>" + T + " or more</b>?",
      answer: ans, type: "choice", options: R.shuffle([ans, "if p > " + T + ":", "if p <= " + T + ":", "if p >= 10 + 1:"]), maxTries: 2,
      steps: ["“" + T + " or more” includes " + T + ", so use >= " + T + ".", "<b>" + ans + "</b>"]
    };
  });

  add("U4L12-med-bug", "L12", "medium", function () {
    var d = data(R.int(4, 6), 2, 25);
    return {
      text: "Pixie wants the total, but the code has a bug. What does it print?" + code(["pts = " + pyList(d), "total = 0", "for p in pts:", "    total = p", "print(total)"]),
      answer: d[d.length - 1], type: "number",
      mistakes: [{ answer: sum(d), message: "That's what it SHOULD print. total = p replaces total each time." }],
      steps: ["total = p replaces the total with each value. It never adds.", "After the loop it holds the last value: <b>" + d[d.length - 1] + "</b>. Fix: total = total + p."]
    };
  });

  add("U4L12-med-best", "L12", "medium", function () {
    var d = until(function () { return data(R.int(5, 7), 1, 40); }, function (d) { return new Set(d).size === d.length && d[d.length - 1] !== Math.max.apply(null, d); });
    var mx = Math.max.apply(null, d);
    return {
      text: "What does this code print?" + code(["pts = " + pyList(d), "best = 0", "for p in pts:", "    if p > best:", "        best = p", "print(best)"]),
      answer: mx, type: "number",
      mistakes: [{ answer: d[d.length - 1], message: "best only changes when p is bigger than best." }],
      steps: ["best keeps the biggest value so far: " + d.reduce(function (acc, p) { var b2 = Math.max(acc.b, p); acc.t.push(b2); acc.b = b2; return acc; }, { b: 0, t: [] }).t.join(", ") + ".",
        "It ends at <b>" + mx + "</b> (the same as max(pts))."]
    };
  });

  add("U4L12-med-plus2", "L12", "medium", function () {
    var d = data(R.int(5, 8), 1, 30), T = R.int(10, 20), hits = d.filter(function (p) { return p >= T; });
    if (!hits.length) { d[0] = T + 2; hits = d.filter(function (p) { return p >= T; }); }
    return {
      text: "Pixie wrote this to count scores of " + T + " or more. What does it print?" + code(["pts = " + pyList(d), "count = 0", "for p in pts:", "    if p >= " + T + ":", "        count = count + 2", "print(count)"]),
      answer: hits.length * 2, type: "number",
      mistakes: [{ answer: hits.length, message: "That's what it should print. It adds 2 each time." }],
      steps: [hits.length + (hits.length === 1 ? " value passes: " : " values pass: ") + hits.join(", ") + ".", "Each adds 2: " + hits.length + " × 2 = <b>" + hits.length * 2 + "</b>. Fix: count = count + 1."]
    };
  });

  add("U4L12-spicy-fill", "L12", "spicy", function () {
    var T = R.int(8, 15), ans = "total = total + p";
    return {
      text: "Pixie wants the total of the scores under " + T + "." + code(["total = 0", "for p in pts:", "    if p < " + T + ":", "        ___", "print(total)"]) + "What goes in the blank?",
      answer: ans, type: "choice", options: R.shuffle([ans, "total = p", "total = total + 1", "count = count + p"]), maxTries: 2,
      steps: ["Add each value that passes the if to the running total.", "<b>" + ans + "</b>"]
    };
  });

  add("U4L12-spicy-two-changes", "L12", "spicy", function () {
    var T = R.int(10, 18), d = data(6, 1, 30), i = R.int(0, 5), nv = R.int(1, 30);
    var d2 = d.slice(); d2[i] = nv;
    var T2 = T + R.pick([-3, 3, 5]);
    var ans = d2.filter(function (p) { return p >= T2; }).length;
    return {
      text: "This code counts high scores." + code(["pts = " + pyList(d), "count = 0", "for p in pts:", "    if p >= " + T + ":", "        count = count + 1", "print(count)"]) +
        "Pixie changes the list to <b>" + pyList(d2) + "</b> and the if line to <b>if p &gt;= " + T2 + ":</b>. What does it print now?",
      answer: ans, type: "number", zeroOk: true,
      steps: ["Values " + T2 + " or more in the new list: " + (d2.filter(function (p) { return p >= T2; }).join(", ") || "none") + ".", "count = <b>" + ans + "</b>"]
    };
  });

  add("U4L12-spicy-shorter", "L12", "spicy", function () {
    var d = data(R.int(5, 7), 1, 30), job = R.pick([["total = " + d.join(" + "), "total = sum(pts)"], ["count = " + d.map(function () { return 1; }).join(" + "), "count = len(pts)"]]);
    return {
      text: "pts = " + pyList(d) + ". Pixie wrote <b>" + job[0] + "</b>. Which line does the same job for any list?",
      answer: job[1], type: "choice", options: R.shuffle(["total = sum(pts)", "count = len(pts)", "total = max(pts)", "count = sum(pts)"]), maxTries: 2,
      steps: [job[1].indexOf("sum") >= 0 ? "Adding every value is sum." : "Adding 1 for each value counts them: that's len.", "<b>" + job[1] + "</b> works even when the list changes."]
    };
  });

  MP.registerUnit({
    id: "u4",
    number: 4,
    title: "Patterns, Algebra and Coding",
    story: "Pixie's Pixels",
    lessons: lessons,
    templates: templates
  });
})(window.MP);
