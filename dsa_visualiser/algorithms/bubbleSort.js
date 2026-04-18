async function bubbleSort() {
  if (isSorting) return;
  setAlgorithmInfo("Bubble Sort", "Best: O(n), Avg: O(n²), Worst: O(n²), Space: O(1)");
  isSorting = true;
  shouldStop = false;
  resetMetrics();
  const startTime = performance.now();

  let bars = document.querySelectorAll(".bar");

  for (let i = 0; i < array.length; i++) {
    for (let j = 0; j < array.length - i - 1; j++) {
      if (shouldStop) { isSorting = false; return; }
      await waitForResume();

      bars = document.querySelectorAll(".bar");
      bars[j].style.background = "red";
      bars[j + 1].style.background = "red";

      await sleep(delay);

      updateStepStats(true, false); // comparison
      logEvent(`Bubble compare index ${j} & ${j + 1}`);
      if (array[j] > array[j + 1]) {
        let temp = array[j];
        array[j] = array[j + 1];
        array[j + 1] = temp;
        updateStepStats(false, true);
        logEvent(`Bubble swap index ${j} & ${j + 1}`);

        displayArray();
        bars = document.querySelectorAll(".bar");
      }

      if (!shouldStop) {
        bars[j].style.background = "blue";
        bars[j + 1].style.background = "blue";
      }
    }
  }

  const endTime = Math.round(performance.now() - startTime);
  metrics.time = endTime;
  updateMetricsUI();
  logEvent(`Bubble Sort completed in ${endTime}ms`);
  isSorting = false;
}
