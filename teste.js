console.log("Try clicking the Run button.");let notas = [8, 6, 7, 5];
s = 0
for (let i = 0; i < notas.length; i++) {
  console.log(`${i + 1}ª nota: ${notas[i]}`);
  s = s + notas[i];
}
med = s / 4;
console.log(`A média foi: ${med}`)