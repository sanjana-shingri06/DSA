async function binarySearch() {
  if (isSorting) return;
  setAlgorithmInfo("Binary Search", "Best: O(1), Avg: O(log n), Worst: O(log n), Space: O(1)");
  isSorting = true;
  shouldStop = false;
  resetMetrics();
  const startTime = performance.now();

  let target = prompt("Enter number to search:");
  target = Number(target);

  if (isNaN(target)) {
    alert("Please enter a valid number.");
    isSorting = false;
    return;
  }

  // Ensure array is sorted for binary search
  const sorted = array.every((v, i) => i === 0 || array[i - 1] <= v);
  if (!sorted) {
    alert("Array needs to be sorted for binary search. Auto-sorting now.");
    array.sort((a, b) => a - b);
    displayArray();
    await sleep(300);
  }

  let left = 0;
  let right = array.length - 1;

  while (left <= right && !shouldStop) {
    await waitForResume();

    let mid = Math.floor((left + right) / 2);

    let bars = document.querySelectorAll(".bar");
    bars.forEach(b => (b.style.background = "blue"));
    bars[mid].style.background = "yellow";

    await sleep(delay);

    updateStepStats(true, false);
    logEvent(`Binary compare arr[${mid}] with target ${target}`);

    if (array[mid] === target) {
      bars[mid].style.background = "green";
      const endTime = Math.round(performance.now() - startTime);
      metrics.time = endTime;
      updateMetricsUI();
      logEvent(`Binary Search found target at index ${mid} in ${endTime}ms`);
      isSorting = false;
      return;
    }

    if (array[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  if (!shouldStop) alert("Not Found");
  isSorting = false;
}
