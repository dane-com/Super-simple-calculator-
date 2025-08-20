function calculate(num1, num2, op) {
  if (op == "+") return num1 + num2;
  if (op == "-") return num1 - num2;
  if (op == "*") return num1 * num2;
  if (op == "/") return num2 == 0 ? "Error: Undefined" : num1 / num2;
}

document.getElementById("equalBtn").onclick = function() {
  const num1 = parseFloat(document.getElementById("num1").value);
  const num2 = parseFloat(document.getElementById("num2").value);
  const op = document.getElementById("operation").value;
  const result = calculate(num1, num2, op);
  document.getElementById("result").textContent = result;
};

document.getElementById("clearBtn").onclick = function() {
  document.getElementById("num1").value = "";
  document.getElementById("num2").value = "";
  document.getElementById("result").textContent = "Result will appear here";
};