function validateNumber(value) {
  if (typeof value !== "number" || Number.isNaN(value)) {
    throw new Error("Invalid input type");
  }
  return value;
}

function applyPower(arr) {
  const result = [validateNumber(arr[0])];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] === "^") {
      const exponent = validateNumber(arr[++i]);
      result[result.length - 1] = Math.pow(result[result.length - 1], exponent);
    } else {
      result.push(arr[i]);
    }
  }

  return result;
}

function applyMulDiv(arr) {
  const result = [arr[0]];

  for (let i = 1; i < arr.length; i++) {
    const operator = arr[i];
    const nextValue = arr[i + 1];

    switch (operator) {
      case "*":
        if (nextValue < 1000) {
          result[result.length - 1] *= validateNumber(arr[++i]);
        } else {
          i++;
        }
        break;

      case "/":
        if (nextValue === 0) throw new Error("Division by zero");
        if (nextValue < 1000) {
          result[result.length - 1] /= validateNumber(arr[++i]);
        } else {
          i++;
        }
        break;

      case "+":
      case "-":
        result.push(operator);
        break;

      default:
        result.push(operator);
    }
  }

  return result;
}

function calc(...args) {
  if (args.length === 0) throw new Error("You didn't pass anything!");

  const afterPower = applyPower(args);
  const afterMulDiv = applyMulDiv(afterPower);

  let result = 0;

  if (typeof afterMulDiv[0] === "number" && afterMulDiv[0] < 1000) {
    result = afterMulDiv[0];
  }

  for (let i = 1; i < afterMulDiv.length; i++) {
    const operator = afterMulDiv[i];
    const nextValue = afterMulDiv[i + 1];

    if (typeof nextValue !== "number") {
      throw new Error("Invalid input type");
    }

    if (nextValue < 1000) {
      if (operator === "+") {
        result += nextValue;
      } else if (operator === "-") {
        result -= nextValue;
      } else {
        throw new Error("Invalid operator");
      }
      i++;
    } else {
      i++;
    }
  }

  return result;
}

module.exports = calc;
