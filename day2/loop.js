//for loop
console.log("for loop")
for (let i = 1; i <= 5; i++) {
  console.log(i);
}

//while loop
console.log("while loop")
let i = 1;
while (i <= 5) {
  console.log(i);
  i++;
}

//do while loop
console.log("do while loop")
i = 1;
do {
  console.log(i);
  i++;
} while (i <= 5);

// break & continue
for (let i = 1; i <= 5; i++) {
  if (i === 3) continue;
  if (i === 5) break;
  console.log(i);
}
