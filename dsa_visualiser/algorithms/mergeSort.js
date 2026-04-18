async function mergeSort() {
  if (isSorting) return;
  setAlgorithmInfo("Merge Sort", "Best: O(n log n), Avg: O(n log n), Worst: O(n log n), Space: O(n)");
  isSorting = true;
  shouldStop = false;
  resetMetrics();
  const startTime = performance.now();

  async function merge(l, m, r) {
    const n1 = m - l + 1;
    const n2 = r - m;
    const L = array.slice(l, m + 1);
    const R = array.slice(m + 1, r + 1);
    let i = 0, j = 0, k = l;

    while (i < n1 && j < n2 && !shouldStop) {
      await waitForResume();
      updateStepStats(true, false);
      logEvent(`Merge compare left[${i}] and right[${j}]`);
      if (L[i] <= R[j]) {
        array[k] = L[i];
        i++;
      } else {
        array[k] = R[j];
        j++;
      }
      updateStepStats(false, true);
      k++;
      displayArray();
      await sleep(delay);
    }

    while (i < n1 && !shouldStop) {
      await waitForResume();
      array[k++] = L[i++];
      updateStepStats(false, true);
      displayArray();
      await sleep(delay);
    }

    while (j < n2 && !shouldStop) {
      await waitForResume();
      array[k++] = R[j++];
      updateStepStats(false, true);
      displayArray();
      await sleep(delay);
    }
  }

  async function mergeSortRec(l, r) {
    if (l >= r || shouldStop) return;
    const m = Math.floor((l + r) / 2);
    await mergeSortRec(l, m);
    await mergeSortRec(m + 1, r);
    await merge(l, m, r);
  }

  await mergeSortRec(0, array.length - 1);
  const endTime = Math.round(performance.now() - startTime);
  metrics.time = endTime;
  updateMetricsUI();
  logEvent(`Merge Sort completed in ${endTime}ms`);
  isSorting = false;
}
