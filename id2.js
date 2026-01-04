// 2. Calculator using switch
// ===============================
function calculate(a, b, operator) {
  switch (operator) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "*":
      return a * b;
    case "/":
      return b !== 0 ? a / b : "Division by zero not allowed";
    default:
      return "Invalid operator";
  }
}

console.log("Calculator Output:", calculate(10, 5, "*"));