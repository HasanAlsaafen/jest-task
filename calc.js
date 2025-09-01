function filterArrayPower(arr) {
  let filterdArray = new Array();
  filterdArray[0] = arr[0];
  for (let i = 1; i < arr.length; i++) {
    switch (arr[i]) {
      case "^":
        filterdArray[filterdArray.length - 1] = Math.pow(
          filterdArray[filterdArray.length - 1],
          arr[++i]
        );

        break;
      default:
        filterdArray.push(arr[i]);
    }
  }
  return filterdArray;
}
function filterArrayMutliDiv(arr) {
  let newarr = filterArrayPower(arr);
  let filterdArray = new Array();
  filterdArray[0] = newarr[0];

  for (let i = 1; i < newarr.length; i++) {
    switch (newarr[i]) {
      case "+":
        filterdArray.push("+");
        break;
      case "-":
        filterdArray.push("-");
        break;
      case "*":
        if (newarr[i + 1] < 1000)
          filterdArray[filterdArray.length - 1] *= newarr[++i];
        else i++;
        break;
      case "/":
        if (newarr[i + 1] === 0) throw new Error("Division by zero");
        else if (newarr[i + 1] < 1000)
          filterdArray[filterdArray.length - 1] /= newarr[++i];
        else i++;
        break;

      default:
        filterdArray.push(newarr[i]);
        break;
    }
  }
  return filterdArray;
}

function calc(...args) {
  let filterdArray = filterArrayMutliDiv(args);
  let result;
  if (typeof filterdArray[0] !== "number")
    throw new Error("Invalid input type");
  else if (filterdArray[0] < 1000) result = filterdArray[0];
  else result = 0;
  for (let i = 1; i < filterdArray.length; i++) {
    switch (filterdArray[i]) {
      case "+":
        {
          if (filterdArray[i + 1] < 1000) result += filterdArray[++i];
          else ++i;
        }
        break;
      case "-":
        {
          if (filterdArray[i + 1] < 1000) result -= filterdArray[++i];
          else i++;
        }
        break;
      default:
        throw new Error("Invalid operator");
    }
  }
  return result;
}
module.exports = calc;
