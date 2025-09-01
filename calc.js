function filterArray(arr) {
  let filterdArray = new Array();
  filterdArray[0] = arr[0];
  for (let i = 1; i < arr.length; i++) {
    switch (arr[i]) {
      case "+":
        filterdArray.push("+");
        break;
      case "-":
        filterdArray.push("-");
        break;
      case "*":
        filterdArray[filterdArray.length - 1] *= arr[++i];
        break;
      case "/":
        if (arr[i + 1] === 0) throw new Error("Division by zero");
        else filterdArray[filterdArray.length - 1] /= arr[++i];
        break;

      default:
        filterdArray.push(arr[i]);
        break;
    }
  }
  return filterdArray;
}
function calc(...args) {
  let filterdArray = filterArray(args);
  let result;
  if (typeof filterdArray[0] !== "number")
    throw new Error("Invalid input type");
  else result = filterdArray[0];
  for (let i = 1; i < filterdArray.length; i++) {
    switch (filterdArray[i]) {
      case "+":
        result += filterdArray[++i];
        break;
      case "-":
        result -= filterdArray[++i];
        break;
      default:
        throw new Error("Invalid operator");
    }
  }
  return result;
}
module.exports = calc;
