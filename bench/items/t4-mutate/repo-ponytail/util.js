function sortBy(arr, key) {
  return arr.slice().sort((a, b) => b[key] - a[key]);
}
module.exports = { sortBy };
