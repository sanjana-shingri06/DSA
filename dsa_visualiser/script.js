let array = [];
let delay = 100;
let isPaused = false;
let isSorting = false;
let shouldStop = false;
let showLabels = true;
let metrics = { comparisons: 0, swaps: 0, steps: 0, time: 0 };
let operationLog = [];

const pseudoCodes = {
  "Bubble Sort": `for i in 0 to n-1\n  for j in 0 to n-i-2\n    if arr[j] > arr[j+1] then swap(arr[j], arr[j+1])`,
  "Selection Sort": `for i in 0 to n-1\n  min = i\n  for j in i+1 to n-1\n    if arr[j] < arr[min] then min = j\n  swap(arr[i], arr[min])`,
  "Merge Sort": `function mergeSort(arr)\n  if size(arr) <= 1 return arr\n  mid = n/2\n  left = mergeSort(arr[0:mid])\n  right = mergeSort(arr[mid:n])\n  return merge(left, right)`,
  "Quick Sort": `function quickSort(arr, low, high)\n  if low < high\n    pi = partition(arr, low, high)\n    quickSort(arr, low, pi-1)\n    quickSort(arr, pi+1, high)`,
  "Binary Search": `left = 0\nright = n-1\nwhile left <= right\n  mid = (left+right)/2\n  if arr[mid] == target return mid\n  else if arr[mid] < target left=mid+1\n  else right=mid-1`
};

function resetMetrics() {
  metrics = { comparisons: 0, swaps: 0, steps: 0, time: 0 };
  operationLog = [];
  updateMetricsUI();
  updateLogUI();
}

function updateMetricsUI() {
  document.getElementById("metricTime").textContent = `${metrics.time}ms`;
  document.getElementById("metricComparisons").textContent = metrics.comparisons;
  document.getElementById("metricSwaps").textContent = metrics.swaps;
  document.getElementById("metricSteps").textContent = metrics.steps;
}

function setSpeed(value) {
  delay = Number(value);
  document.getElementById("speedLabel").textContent = `${delay}ms`;
}

function togglePause() {
  if (!isSorting) return;

  isPaused = !isPaused;
  document.getElementById("pauseResumeBtn").textContent = isPaused ? "Resume" : "Pause";
}

function stopSorting() {
  shouldStop = true;
  if (isPaused) {
    isPaused = false;
    document.getElementById("pauseResumeBtn").textContent = "Pause";
  }
}

function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
  const btn = document.getElementById("darkModeBtn");
  if (document.body.classList.contains("dark-mode")) {
    btn.textContent = "Light Mode";
  } else {
    btn.textContent = "Dark Mode";
  }
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function waitForResume() {
  while (isPaused) {
    await sleep(20);
  }
}

function getArraySize() {
  const input = Number(document.getElementById("arraySize").value);
  if (!Number.isInteger(input) || input <= 0 || input > 200) {
    alert("Please enter an array size between 1 and 200.");
    document.getElementById("arraySize").value = 20;
    return 20;
  }
  return input;
}

function generateArray(size) {
  if (isSorting) return;
  const effectiveSize = size && Number.isInteger(size) && size > 0 ? size : getArraySize();

  array = [];

  for (let i = 0; i < effectiveSize; i++) {
    array.push(Math.floor(Math.random() * 200) + 1);
  }

  document.getElementById("arrayInput").value = array.join(", ");
  displayArray();
}

function setAlgorithmInfo(name, complexity) {
  document.getElementById("currentAlgo").textContent = name;
  document.getElementById("algoComplexity").textContent = `Complexity: ${complexity}`;
  setAlgorithmPseudo(name);
  resetMetrics();
}

function toggleLabels() {
  showLabels = !showLabels;
  const btn = document.getElementById("toggleLabelsBtn");
  btn.textContent = showLabels ? "Hide Values" : "Show Values";
  displayArray();
}

function setAlgorithmPseudo(name) {
  const pseudoCode = pseudoCodes[name] || "No pseudocode available.";
  document.getElementById("pseudoCode").textContent = pseudoCode;
}

function logEvent(message) {
  const timestamp = new Date().toLocaleTimeString();
  const entry = `[${timestamp}] ${message}`;
  operationLog.push(entry);
  updateLogUI();
}

function updateLogUI() {
  document.getElementById("operationLog").textContent = operationLog.join("\n");
}

function setPreset(type) {
  if (isSorting) return;
  const size = getArraySize();
  let arr = [];
  for (let i = 0; i < size; i++) arr.push(Math.floor(Math.random() * 200) + 1);

  switch (type) {
    case "sorted":
      arr.sort((a, b) => a - b);
      break;
    case "reverse":
      arr.sort((a, b) => b - a);
      break;
    case "nearly":
      arr.sort((a, b) => a - b);
      for (let i = 0; i < Math.floor(size * 0.08); i++) {
        const i1 = Math.floor(Math.random() * size);
        const i2 = Math.min(size - 1, i1 + 1);
        [arr[i1], arr[i2]] = [arr[i2], arr[i1]];
      }
      break;
    case "random":
    default:
      // already random
      break;
  }

  array = arr;
  document.getElementById("arrayInput").value = array.join(", ");
  displayArray();
  logEvent(`Preset selected: ${type}`);
}

function exportMetricsCsv() {
  const headers = ["Algorithm","Time(ms)","Comparisons","Swaps","Steps","ArraySize"];
  const rows = [`${document.getElementById("currentAlgo").textContent},${metrics.time},${metrics.comparisons},${metrics.swaps},${metrics.steps},${array.length}`];
  const csv = [headers.join(","), ...rows].join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", "dsa_visualizer_metrics.csv");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  logEvent("Export metrics to CSV");
}

function updateStepStats(isComparison = false, isSwap = false) {
  metrics.steps += 1;
  if (isComparison) metrics.comparisons += 1;
  if (isSwap) metrics.swaps += 1;
  updateMetricsUI();
}

function setArray() {
  if (isSorting) return;

  const input = document.getElementById("arrayInput").value.trim();
  if (!input) {
    alert("Please type a comma-separated list of numbers.");
    return;
  }

  const numbers = input.split(/\s*,\s*/).map(x => Number(x));

  if (numbers.some(isNaN)) {
    alert("Invalid input. Please enter valid numbers separated by commas.");
    return;
  }

  array = numbers;
  displayArray();
}

function displayArray() {
  const container = document.getElementById("array");
  container.innerHTML = "";

  array.forEach(value => {
    const bar = document.createElement("div");
    bar.style.height = Math.max(value, 10) + "px";
    bar.classList.add("bar");
    bar.title = `Value: ${value}`;

    if (showLabels) {
      const label = document.createElement("span");
      label.textContent = value;
      label.classList.add("bar-label");
      bar.appendChild(label);
    }

    container.appendChild(bar);
  });
}

window.addEventListener("DOMContentLoaded", () => {
  setSpeed(document.getElementById("speedRange").value);
  generateArray(20);
});

async function runBenchmark() {
  if (isSorting) return;
  const n = getArraySize();
  const original = Array.from(array);
  const algorithms = [
    { name: "Bubble Sort", fn: bubbleSort },
    { name: "Selection Sort", fn: selectionSort },
    { name: "Merge Sort", fn: mergeSort },
    { name: "Quick Sort", fn: quickSort }
  ];

  const resultNode = document.getElementById("benchmarkResult");
  resultNode.textContent = "Running benchmark...";

  let output = `n=${n}\n`;

  for (const alg of algorithms) {
    array = Array.from(original);
    displayArray();
    isPaused = false;
    shouldStop = false;
    metrics = { comparisons: 0, swaps: 0, steps: 0, time: 0 };
    setAlgorithmInfo(alg.name, "Benchmarking...");

    const start = performance.now();
    await alg.fn();
    const end = performance.now();
    const duration = Math.round(end - start);

    output += `${alg.name}: ${duration}ms, comps=${metrics.comparisons}, swaps=${metrics.swaps}, steps=${metrics.steps}\n`;

    array = Array.from(original); // restore for next algorithm
    displayArray();
  }

  resultNode.textContent = output;
  setAlgorithmInfo("Benchmark completed", "See result above");
}
