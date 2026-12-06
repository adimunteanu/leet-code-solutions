// Write a function that returns the N-th number in the Fibonacci sequence.
//  The Fibonacci sequence is the series of numbers 1, 1, 2, 3, 5, 8, ...
//   where the next number is found by adding up the two previous numbers.  The
//   2 is found by adding the two numbers before it (1+1), the 3 is found by
var fibonacci = function (N) {
  if (N === 0) return 0;
  if (N === 1) return 1;
  return fibonacci(N - 1) + fibonacci(N - 2);
};
