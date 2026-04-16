// FizzBuzz
//
// Assumptions:
// - 0 is treated as FizzBuzz
// - Range includes both ends. (Start and End)
// - Non integer inputs are rejected

/**
 * Generate FizzBuzz list
 */
function fizzBuzz(start, end) {
  const error = validateInput(start, end);
  if (error) return error;

  const list = [];
  for (let index = start; index <= end; index++) {
    const isFizz = index % 3 === 0;
    const isBuzz = index % 5 === 0;

    if (isFizz && isBuzz) {
      list.push("FizzBuzz");
    } else if (isFizz) {
      list.push("Fizz");
    } else if (isBuzz) {
      list.push("Buzz");
    } else {
      list.push(index);
    }
  }

  console.log(list.join("\n"));
}

/**
 * Validate inputs
 */
function validateInput(start, end) {
  if (!Number.isInteger(start) || !Number.isInteger(end)) {
    return "Error: Input must be an integer";
  }

  if (start > end) {
    return "Error: Start must be less than end";
  }

  return null;
}

fizzBuzz(0, 100);
