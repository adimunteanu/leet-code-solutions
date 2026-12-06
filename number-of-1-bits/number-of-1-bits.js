/**
 * @param {number} n - a positive integer
 * @return {number}
 */
var hammingWeight = function (n) {
  let result = 0;
  let aux = n;

  while (aux > 0) {
    result += aux & 1;
    aux = aux >>> 1;
  }

  return result;
};
