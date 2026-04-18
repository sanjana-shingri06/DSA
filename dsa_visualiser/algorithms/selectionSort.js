async function selectionSort() {
  if (isSorting) return;
  setAlgorithmInfo("Selection Sort", "Best: O(n²), Avg: O(n²), Worst: O(n²), Space: O(1)");
  isSorting = true;
  shouldStop = false;
  resetMetrics();
  const startTime = performance.now();

  for (let i = 0; i < array.length; i++) {
    if (shouldStop) { isSorting = false; return; }
    await waitForResume();

    let min = i;
    let bars = document.querySelectorAll(".bar");

    for (let j = i + 1; j < array.length; j++) {
      if (shouldStop) { isSorting = false; return; }
      await waitForResume();

      bars[j].style.background = "red";
      await sleep(delay);

      updateStepStats(true, false);
      logEvent(`Selection compare index ${j} and ${min}`);
      if (array[j] < array[min]) {
        min = j;
        logEvent(`Selection new min index ${min}`);
      }

      bars[j].style.background = "blue";
    }

    if (min !== i) {
      let temp = array[i];
      array[i] = array[min];
      array[min] = temp;
      updateStepStats(false, true);
      logEvent(`Selection swap index ${i} and ${min}`);
      displayArray();
    }
  }

  const endTime = Math.round(performance.now() - startTime);
  metrics.time = endTime;
  updateMetricsUI();
  logEvent(`Selection Sort completed in ${endTime}ms`);
  isSorting = false;
}
