async function quickSort() {
  if (isSorting) return;
  setAlgorithmInfo("Quick Sort", "Best: O(n log n), Avg: O(n log n), Worst: O(n²) (rare), Space: O(log n)");
  isSorting = true;
  shouldStop = false;
  resetMetrics();
  const startTime = performance.now();

  async function partition(low, high) {
    let pivot = array[high];
    let i = low - 1;

    for (let j = low; j < high && !shouldStop; j++) {
      await waitForResume();
      updateStepStats(true, false);
      logEvent(`Quick compare arr[${j}] to pivot arr[${high}]`);
      if (array[j] < pivot) {
        i++;
        [array[i], array[j]] = [array[j], array[i]];
        updateStepStats(false, true);
        logEvent(`Quick swap arr[${i}] and arr[${j}]`);
        displayArray();
        await sleep(delay);
      }
    }

    [array[i + 1], array[high]] = [array[high], array[i + 1]];
    updateStepStats(false, true);
    displayArray();
    await sleep(delay);
    return i + 1;
  }

  async function quickSortRec(low, high) {
    if (low < high && !shouldStop) {
      let pi = await partition(low, high);
      await quickSortRec(low, pi - 1);
      await quickSortRec(pi + 1, high);
    }
  }

  await quickSortRec(0, array.length - 1);
  const endTime = Math.round(performance.now() - startTime);
  metrics.time = endTime;
  updateMetricsUI();
  logEvent(`Quick Sort completed in ${endTime}ms`);
  isSorting = false;
}
