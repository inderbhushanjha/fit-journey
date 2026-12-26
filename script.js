const days = [
  {
    name: "Monday · Push",
    short: "Mon",
    type: "STRENGTH",
    focus: "Chest · shoulders · triceps",
    duration: "~45 MIN",
    note: "Keep shoulder blades stable on presses. Use controlled reps and stop 2–3 reps before failure.",
    items: [
      [
        "Machine chest press",
        "3 × 8–12",
        "Chest · triceps",
        "Sit with handles around mid-chest. Keep feet planted, press without locking elbows, then return slowly.",
      ],
      [
        "Incline dumbbell press",
        "2 × 8–12",
        "Upper chest · shoulders",
        "Set bench to a slight incline. Lower dumbbells beside upper chest; press up smoothly without clanging them.",
      ],
      [
        "Seated shoulder press",
        "2 × 8–12",
        "Shoulders · triceps",
        "Brace your core. Press overhead in a comfortable range; don't arch your lower back.",
      ],
      [
        "Dumbbell lateral raise",
        "2 × 12–15",
        "Side delts",
        "Use light weights. Raise arms out to the sides to about shoulder height; avoid swinging.",
      ],
      [
        "Rope triceps pushdown",
        "2 × 10–15",
        "Triceps",
        "Keep elbows close to your sides. Straighten arms, separate rope ends slightly, return with control.",
      ],
    ],
  },
  {
    name: "Tuesday · Pull",
    short: "Tue",
    type: "STRENGTH",
    focus: "Back · rear shoulders · biceps",
    duration: "~45 MIN",
    note: "Pull with your elbows rather than shrugging. Keep your torso steady.",
    items: [
      [
        "Lat pulldown",
        "3 × 8–12",
        "Lats · upper back",
        "Set thighs under pads. Pull bar toward upper chest with elbows down; don't swing or pull behind your neck.",
      ],
      [
        "Seated cable row",
        "3 × 8–12",
        "Mid-back",
        "Sit tall, pull handle toward lower ribs and squeeze shoulder blades gently. Return without rounding hard.",
      ],
      [
        "Chest-supported row",
        "2 × 10–12",
        "Upper back",
        "Keep chest on the pad. Pull elbows back, pause briefly, lower slowly.",
      ],
      [
        "Face pull",
        "2 × 12–15",
        "Rear delts · upper back",
        "Set rope around face height. Pull toward forehead with elbows high; use a light load.",
      ],
      [
        "Dumbbell curl",
        "2 × 10–12",
        "Biceps",
        "Keep elbows near your sides. Curl without rocking your torso; lower slowly.",
      ],
    ],
  },
  {
    name: "Wednesday · Cardio + core",
    short: "Wed",
    type: "CONDITIONING",
    focus: "Aerobic fitness · trunk stability",
    duration: "~40–45 MIN",
    note: "Keep cardio at a pace where you can speak in short sentences. This is not an all-out day.",
    items: [
      [
        "Brisk treadmill walk",
        "15 min",
        "Cardio",
        "Walk at a pace that raises your breathing but still lets you talk. Increase incline only if comfortable.",
      ],
      [
        "Stationary bike",
        "8 min",
        "Cardio",
        "Use light-to-moderate resistance and pedal smoothly. Avoid sprinting in the first weeks.",
      ],
      [
        "Dead bug",
        "2 × 8 each side",
        "Core",
        "Lie on your back, brace gently, lower opposite arm and leg without letting your lower back arch.",
      ],
      [
        "Front plank",
        "2 × 20–30 sec",
        "Core",
        "Elbows under shoulders. Keep a straight line from head to heels; stop before hips sag.",
      ],
      [
        "Bird dog",
        "2 × 8 each side",
        "Core · stability",
        "On hands and knees, extend opposite arm and leg while keeping hips level; move slowly.",
      ],
    ],
  },
  {
    name: "Thursday · Legs",
    short: "Thu",
    type: "STRENGTH",
    focus: "Quads · hamstrings · glutes · calves",
    duration: "~45 MIN",
    note: "Start conservatively. Use a range of motion you can control without pain.",
    items: [
      [
        "Leg press",
        "3 × 8–12",
        "Quads · glutes",
        "Set feet about shoulder-width. Lower until comfortable while keeping hips down; press through whole foot.",
      ],
      [
        "Goblet squat",
        "2 × 8–12",
        "Quads · glutes",
        "Hold one dumbbell at chest. Sit between hips, keep heels down and knees tracking over toes.",
      ],
      [
        "Seated leg curl",
        "2 × 10–15",
        "Hamstrings",
        "Align knees with machine pivot. Curl heels down/back, pause, then return slowly.",
      ],
      [
        "Leg extension",
        "2 × 10–15",
        "Quads",
        "Align knees with machine pivot. Extend smoothly without kicking; lower under control.",
      ],
      [
        "Standing calf raise",
        "2 × 12–15",
        "Calves",
        "Rise onto the balls of your feet, pause at the top and lower through a comfortable stretch.",
      ],
    ],
  },
  {
    name: "Friday · Upper body",
    short: "Fri",
    type: "STRENGTH",
    focus: "Chest · back · shoulders · arms",
    duration: "~45 MIN",
    note: "Moderate effort today. Avoid turning every set into a maximum effort set.",
    items: [
      [
        "Incline chest press machine",
        "2 × 8–12",
        "Chest",
        "Adjust seat so handles start near upper chest. Press smoothly and return with control.",
      ],
      [
        "Neutral-grip lat pulldown",
        "2 × 8–12",
        "Back",
        "Use a comfortable grip. Drive elbows down and avoid leaning far back.",
      ],
      [
        "Cable row",
        "2 × 10–12",
        "Back",
        "Keep torso still, pull to lower ribs and control the return.",
      ],
      [
        "Lateral raise",
        "2 × 12–15",
        "Shoulders",
        "Choose a light load and raise without momentum.",
      ],
      [
        "Hammer curl",
        "2 × 10–12",
        "Biceps · forearms",
        "Hold dumbbells with palms facing inward; curl without swinging.",
      ],
      [
        "Cable triceps pressdown",
        "2 × 10–12",
        "Triceps",
        "Keep upper arms still and extend elbows smoothly.",
      ],
    ],
  },
  {
    name: "Saturday · Easy cardio + mobility",
    short: "Sat",
    type: "CONDITIONING",
    focus: "Stamina · mobility · recovery",
    duration: "~35–45 MIN",
    note: "Easy day. You should finish feeling better, not exhausted.",
    items: [
      [
        "Incline treadmill walk",
        "15–20 min",
        "Cardio",
        "Start flat or at a gentle incline. Keep a conversational pace and hold rails only if needed for balance.",
      ],
      [
        "Easy stationary bike",
        "5–8 min",
        "Cardio",
        "Pedal at a comfortable pace with light resistance.",
      ],
      [
        "Hip flexor stretch",
        "2 × 20 sec each side",
        "Mobility",
        "Half-kneel, gently tuck pelvis and shift forward until you feel a mild front-hip stretch.",
      ],
      [
        "Chest doorway stretch",
        "2 × 20 sec",
        "Mobility",
        "Place forearm on doorframe and gently turn away; keep stretch mild, not painful.",
      ],
      [
        "Thoracic rotations",
        "2 × 8 each side",
        "Mobility",
        "On hands and knees, rotate one arm toward ceiling while following it with your eyes.",
      ],
    ],
  },
  {
    name: "Sunday · Recovery",
    short: "Sun",
    type: "RECOVERY",
    focus: "Rest · easy movement",
    duration: "20–30 MIN OPTIONAL",
    note: "No lifting required. Recovery is part of the plan; skip even the walk if you need rest.",
    items: [
      [
        "Easy outdoor walk",
        "20–30 min",
        "Active recovery",
        "Walk at a relaxed pace. You should be able to hold a full conversation.",
      ],
      [
        "Gentle full-body mobility",
        "5–10 min",
        "Mobility",
        "Move gently through comfortable ranges. No bouncing or forcing stretches.",
      ],
    ],
  },
];
const STORE = "fitJourney2027_v1";
let state = JSON.parse(
  localStorage.getItem(STORE) || '{"checks":{},"entries":[]}',
);
state.entries = state.entries || [];
state.checks = state.checks || {};
state.dailyChecks = state.dailyChecks || {};
state.muscleLog = state.muscleLog || {};
let selected = 0,
  seconds = 2700,
  tick = null;
function save() {
  localStorage.setItem(STORE, JSON.stringify(state));
}
function renderNav() {
  document.getElementById("dayNav").innerHTML = days
    .map(
      (d, i) =>
        `<button class="day-btn ${i === selected ? "active" : ""} ${isDone(i) ? "done" : ""}" onclick="selectDay(${i})"><b>${d.short}</b><span>${d.type === "STRENGTH" ? "Lift" : d.type === "RECOVERY" ? "Rest" : "Cardio"}</span></button>`,
    )
    .join("");
}
function currentLogDate() {
  return (
    document.getElementById("journalDate")?.value ||
    new Date().toISOString().slice(0, 10)
  );
}
function sessionKey(date = currentLogDate(), day = selected) {
  return date + "_" + day;
}
function checkedForDay(day = selected, date = currentLogDate()) {
  return state.dailyChecks[sessionKey(date, day)] || [];
}
function isDone(i) {
  return checkedForDay(i).length === days[i].items.length;
}
function selectDay(i) {
  selected = i;
  render();
}
function selectToday() {
  let d = (new Date().getDay() + 6) % 7;
  selectDay(d);
}
function render() {
  const d = days[selected],
    checks = checkedForDay();
  document.getElementById("dayType").textContent = d.type;
  document.getElementById("dayName").textContent = d.name;
  document.getElementById("dayFocus").textContent = d.focus;
  document.getElementById("dayDuration").textContent = d.duration;
  document.getElementById("dayNote").textContent = d.note;
  document.getElementById("exerciseList").innerHTML = d.items
    .map(
      (x, i) =>
        `<div class="exercise"><div class="num">${String(i + 1).padStart(2, "0")}</div><div><h3>${x[0]}</h3><div class="meta">${x[1]} · ${x[2]}</div><div class="note" style="margin-top:5px">${x[3]}</div></div><div class="actions"><a class="link" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(x[0] + " proper form tutorial")}" aria-label="Find video demonstration for ${x[0]}">▶ Demo</a><input class="check" type="checkbox" ${checks.includes(i) ? "checked" : ""} onchange="toggleExercise(${i},this.checked)" aria-label="Mark ${x[0]} complete"></div></div>`,
    )
    .join("");
  document.getElementById("doneCount").textContent =
    `${checks.length} / ${d.items.length} completed`;
  renderNav();
  renderWeek();
  renderMuscleMap();
}
function musclesForExercise(x) {
  const name = (x[0] || "").toLowerCase(),
    group = (x[2] || "").toLowerCase(),
    t = name + " " + group,
    m = [];
  if (/chest|pec/.test(t)) m.push("chest");
  if (/shoulder|delt|lateral raise/.test(t)) m.push("shoulders");
  if (/bicep|curl/.test(t)) m.push("biceps");
  if (/tricep|pressdown|pushdown/.test(t)) m.push("triceps");
  if (/back|lat|row|pulldown/.test(t)) m.push("back");
  if (/quad|leg press|squat|leg extension/.test(t)) m.push("quads");
  if (/hamstring|leg curl|romanian deadlift|rdl/.test(t)) m.push("hamstrings");
  if (/glute|hip thrust/.test(t)) m.push("glutes");
  if (/calf/.test(t)) m.push("calves");
  if (/core|plank|dead bug|bird dog/.test(t)) m.push("core");
  if (/walk|bike|cardio|treadmill/.test(t)) m.push("cardio");
  if (/stretch|mobility|rotation/.test(t)) m.push("mobility");
  return [...new Set(m)];
}
function toggleExercise(i, v) {
  const date = currentLogDate(),
    key = sessionKey(date, selected),
    a = state.dailyChecks[key] || [];
  state.dailyChecks[key] = v
    ? [...new Set([...a, i])]
    : a.filter((n) => n !== i);
  const logs = state.muscleLog[date] || [];
  const exercise = days[selected].items[i];
  state.muscleLog[date] = v
    ? [
        ...logs.filter(
          (x) => !(x.day === days[selected].name && x.exercise === exercise[0]),
        ),
        {
          day: days[selected].name,
          exercise: exercise[0],
          muscles: musclesForExercise(exercise),
        },
      ]
    : logs.filter(
        (x) => !(x.day === days[selected].name && x.exercise === exercise[0]),
      );
  save();
  render();
  renderJournal();
}
function renderMuscleMap() {
  const date = currentLogDate(),
    logs = state.muscleLog[date] || [],
    active = [...new Set(logs.flatMap((x) => x.muscles || []))];
  document.getElementById("muscleMapDate").textContent = date;
  document
    .querySelectorAll(".muscle-part")
    .forEach((el) =>
      el.classList.toggle(
        "active",
        active.includes(el.parentElement.getAttribute("data-muscle")),
      ),
    );
  const names = {
    chest: "Chest",
    shoulders: "Shoulders",
    biceps: "Biceps",
    triceps: "Triceps",
    back: "Back",
    quads: "Quadriceps",
    hamstrings: "Hamstrings",
    glutes: "Glutes",
    calves: "Calves",
    core: "Core",
  };
  document.getElementById("muscleSummary").innerHTML = active.length
    ? active
        .map((k) => `<span class="muscle-chip">${names[k] || k}</span>`)
        .join("")
    : '<span class="muted" style="font-size:12px">No completed exercises logged for this date yet.</span>';
}
function resetDay() {
  const date = currentLogDate(),
    key = sessionKey(date, selected);
  state.dailyChecks[key] = [];
  state.muscleLog[date] = (state.muscleLog[date] || []).filter(
    (x) => x.day !== days[selected].name,
  );
  save();
  render();
  renderJournal();
}
function renderWeek() {
  const ref = new Date(currentLogDate() + "T12:00:00"),
    monday = new Date(ref);
  monday.setDate(ref.getDate() - ((ref.getDay() + 6) % 7));
  let count = 0;
  for (let i = 0; i < 7; i++) {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    const key = d.toISOString().slice(0, 10);
    if (checkedForDay(i, key).length === days[i].items.length) count++;
  }
  const pct = Math.round((count / 7) * 100);
  document
    .getElementById("weekRing")
    .style.setProperty("--progress", pct + "%");
  document.getElementById("weekPct").textContent = pct + "%";
  document.getElementById("weekProgressText").textContent = count
    ? `${count} of 7 days completed this week.`
    : "Complete your first session to start.";
}
function updateTimer() {
  let m = Math.floor(seconds / 60),
    s = seconds % 60;
  document.getElementById("timer").textContent =
    String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
}
function startTimer() {
  if (tick) return;
  tick = setInterval(() => {
    if (seconds > 0) {
      seconds--;
      updateTimer();
    } else {
      pauseTimer();
      alert("45-minute session timer complete. Great work!");
    }
  }, 1000);
}
function pauseTimer() {
  clearInterval(tick);
  tick = null;
}
function resetTimer() {
  pauseTimer();
  seconds = 2700;
  updateTimer();
}
const journalFields = [
  "weight",
  "waist",
  "bench",
  "calories",
  "protein",
  "sleep",
  "steps",
  "workout",
  "duration",
  "energy",
  "soreness",
  "journalNotes",
];
function clearJournalForm() {
  journalFields.forEach((id) => (document.getElementById(id).value = ""));
}
function saveEntry() {
  const date =
    document.getElementById("journalDate").value ||
    new Date().toISOString().slice(0, 10);
  const entry = { date };
  journalFields.forEach(
    (id) => (entry[id] = document.getElementById(id).value.trim()),
  );
  if (!journalFields.some((id) => entry[id])) {
    alert("Add at least one data point before saving.");
    return;
  }
  state.entries = state.entries.filter((e) => e.date !== date);
  state.entries.push(entry);
  state.entries.sort((a, b) => b.date.localeCompare(a.date));
  save();
  renderJournal();
  clearJournalForm();
  document.getElementById("journalDate").value = date;
}
function csvCell(v) {
  let s = String(v ?? "");
  return '"' + s.replace(/"/g, '""') + '"';
}
function downloadFile(name, content, type) {
  const blob = new Blob([content], { type }),
    url = URL.createObjectURL(blob),
    a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
function exportCSV() {
  const cols = [
      "date",
      ...journalFields,
      "muscleGroupsTrained",
      "completedExercises",
    ],
    dates = [
      ...new Set([
        ...state.entries.map((e) => e.date),
        ...Object.keys(state.muscleLog),
      ]),
    ].sort(),
    rows = [
      cols,
      ...dates.map((date) => {
        const e = state.entries.find((x) => x.date === date) || {},
          logs = state.muscleLog[date] || [];
        return [
          ...cols.slice(0, -2).map((k) => e[k] ?? ""),
          [...new Set(logs.flatMap((x) => x.muscles || []))].join("; "),
          logs.map((x) => x.exercise).join("; "),
        ];
      }),
    ];
  if (!dates.length) {
    alert("There are no journal entries to export yet.");
    return;
  }
  downloadFile(
    "fit-journey-progress.csv",
    "\uFEFF" + rows.map((r) => r.map(csvCell).join(",")).join("\r\n"),
    "text/csv;charset=utf-8",
  );
}
function exportBackup() {
  const payload = {
    app: "Fit Journey",
    version: 2,
    exportedAt: new Date().toISOString(),
    state,
  };
  downloadFile(
    "fit-journey-backup-" + new Date().toISOString().slice(0, 10) + ".json",
    JSON.stringify(payload, null, 2),
    "application/json",
  );
}
function importBackup(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result),
        incoming = data.state || data;
      if (!Array.isArray(incoming.entries) || !incoming.checks)
        throw new Error("This file does not look like a Fit Journey backup.");
      if (
        !confirm(
          "Restore this backup? It will replace the journal and workout checkmarks currently saved in this browser.",
        )
      )
        return;
      state = {
        ...incoming,
        checks: incoming.checks || {},
        dailyChecks: incoming.dailyChecks || {},
        muscleLog: incoming.muscleLog || {},
        entries: incoming.entries || [],
      };
      save();
      render();
      renderJournal();
      alert("Backup restored successfully.");
    } catch (err) {
      alert("Could not restore backup: " + err.message);
    } finally {
      event.target.value = "";
    }
  };
  reader.readAsText(file);
}
function renderJournal() {
  const sorted = state.entries
      .slice()
      .sort((a, b) => a.date.localeCompare(b.date)),
    valid = (key) =>
      sorted
        .filter((e) => e[key] !== undefined && e[key] !== "")
        .map((e) => Number(e[key]))
        .filter(Number.isFinite);
  const weights = valid("weight"),
    waists = valid("waist"),
    proteins = valid("protein"),
    sessions = Object.values(state.muscleLog).filter(
      (logs) => logs && logs.length,
    ).length;
  const delta =
    weights.length > 1
      ? (weights[weights.length - 1] - weights[0]).toFixed(1) + " kg"
      : "—";
  const avgProtein = proteins.length
    ? (proteins.reduce((a, b) => a + b, 0) / proteins.length).toFixed(0) + " g"
    : "—";
  const stats = [
    ["Weight change", delta],
    ["Latest waist", waists.length ? waists[waists.length - 1] + " cm" : "—"],
    ["Average protein", avgProtein],
    ["Logged training days", sessions],
  ];
  document.getElementById("journalStats").innerHTML = stats
    .map((x) => `<div class="statbox"><b>${x[1]}</b><span>${x[0]}</span></div>`)
    .join("");
  const trend = document.getElementById("weightTrend"),
    points = sorted.filter((e) => e.weight !== undefined && e.weight !== "");
  if (points.length < 2) {
    trend.innerHTML =
      '<p class="note">Add at least two weight entries to see a trend line.</p>';
  } else {
    const vals = points.map((e) => Number(e.weight)),
      min = Math.min(...vals) - 1,
      max = Math.max(...vals) + 1,
      coords = vals
        .map((v, i) => {
          const x = 20 + (i * 560) / (vals.length - 1),
            y = 110 - ((v - min) / (max - min)) * 85;
          return `${x},${y}`;
        })
        .join(" ");
    trend.innerHTML = `<svg viewBox="0 0 600 135" role="img" aria-label="Body weight trend chart" style="width:100%;max-width:650px;background:#0e1711;border-radius:12px"><line x1="20" y1="112" x2="580" y2="112" stroke="#405348"/><polyline points="${coords}" fill="none" stroke="#a7f36b" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>${vals
      .map((v, i) => {
        const x = 20 + (i * 560) / (vals.length - 1),
          y = 110 - ((v - min) / (max - min)) * 85;
        return `<circle cx="${x}" cy="${y}" r="4" fill="#d4ffad"/>`;
      })
      .join(
        "",
      )}<text x="20" y="130" fill="#a4b5a9" font-size="10">${points[0].date}</text><text x="580" y="130" text-anchor="end" fill="#a4b5a9" font-size="10">${points[points.length - 1].date}</text></svg>`;
  }
  const keys = [
      "date",
      "weight",
      "waist",
      "bench",
      "calories",
      "protein",
      "sleep",
      "steps",
      "workout",
      "duration",
      "energy",
      "soreness",
      "journalNotes",
    ],
    labels = [
      "Date",
      "Weight kg",
      "Waist cm",
      "Bench kg",
      "kcal",
      "Protein g",
      "Sleep h",
      "Steps",
      "Workout",
      "Minutes",
      "Energy",
      "Soreness",
      "Notes",
    ];
  const history = document.getElementById("history");
  const dates = [
    ...new Set([...sorted.map((e) => e.date), ...Object.keys(state.muscleLog)]),
  ]
    .sort()
    .reverse();
  history.innerHTML = dates.length
    ? `<table class="journal-table"><thead><tr>${[...labels, "Muscles trained", "Exercises completed"].map((x) => `<th>${x}</th>`).join("")}</tr></thead><tbody>${dates
        .map((date) => {
          const e = sorted.find((x) => x.date === date) || { date },
            logs = state.muscleLog[date] || [],
            muscles = [...new Set(logs.flatMap((x) => x.muscles || []))].join(
              ", ",
            ),
            exercises = logs.map((x) => x.exercise).join(", ");
          return `<tr>${keys
            .map(
              (k) =>
                `<td>${String(e[k] ?? "")
                  .replace(/&/g, "&amp;")
                  .replace(/</g, "&lt;")
                  .replace(/>/g, "&gt;")}</td>`,
            )
            .join("")}<td>${muscles}</td><td>${exercises}</td></tr>`;
        })
        .join("")}</tbody></table>`
    : '<span class="muted">No entries yet.</span>';
}
function getLocalDateString(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

document.getElementById("journalDate").value = getLocalDateString();
document.getElementById("journalDate").addEventListener("change", () => {
  render();
  renderMuscleMap();
});

selectToday();
renderJournal();
updateTimer();

// Register Service Worker for Android PWA support
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js");
  });
}

// Hide startup loader once app is loaded
window.addEventListener("DOMContentLoaded", () => {
  setTimeout(() => {
    const loader = document.getElementById("app-loader");
    if (loader) {
      loader.style.opacity = "0";
      loader.style.visibility = "hidden";
      setTimeout(() => loader.remove(), 500);
    }
  }, 900); // 900ms display for smooth transition
});
