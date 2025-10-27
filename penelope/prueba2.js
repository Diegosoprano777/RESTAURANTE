let var1 = false;  // 1
let var2 = false; // 0

if (var1 && var2) {
  console.log("Ambas variables son verdaderas");
} else if (var1 || var2) {
  console.log("Al menos una variable es verdadera");
} else {
  console.log("Ambas variables son falsas");
}
