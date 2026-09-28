function sortBy(arr, key) {
  // sort on a copy: Array#sort mutates in place, and callers keep
  // using the input array (e.g. display.render's entry-order roster)
  return arr.slice().sort((a, b) => b[key] - a[key]);
}
module.exports = { sortBy };
