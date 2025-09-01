function calc(...args) {
  let result;
  if (typeof args[0] !== "number") throw new Error("Invalid input type");
  else result = args[0];
  for (let i = 1; i < args.length; i++) {
    switch (args[i]) {
      case "+":
        result += args[++i];
        break;
      case "-":
        result -= args[++i];
        break;
      case "*":
        result *= args[++i];
        break;
      case "/":
        if (args[i + 1] === 0) throw new Error("Division by zero");
        result /= args[++i];
        break;
      default:
        throw new Error("Invalid operator");
    }
  }
  return result;
}
module.exports = calc;
