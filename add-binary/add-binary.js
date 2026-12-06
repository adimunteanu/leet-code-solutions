/**
 * @param {string} a
 * @param {string} b
 * @return {string}
 */
var addBinary = function (a, b) {
  if (a.length > b.length) {
    b = b.padStart(a.length, "0");
  } else if (b.length > a.length) {
    a = a.padStart(b.length, "0");
  }

  a = a.split("").reverse().join("");
  b = b.split("").reverse().join("");
  let carry = 0;
  let i = 0;
  let result = "";

  while (i < a.length) {
    const digitSum = Number(a[i]) + Number(b[i]) + carry;

    carry = digitSum >= 2 ? 1 : 0;

    result += (digitSum % 2).toString();
    i++;
  }

  if (carry === 1) {
    result += "1";
  }

  return result.split("").reverse().join("");
};

console.log(addBinary("1010", "1011"));
