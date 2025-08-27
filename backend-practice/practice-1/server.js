import fs from "fs";
// console.log("starting");
// fs.writeFileSync("text.txt", "abuzar is your best friend", () => {});
// console.log("ending");
// console.log("startin2");

fs.writeFile("text2.txt", "abuzar is 2", () => {
  console.log("ending");
//   fs.readFile("text2.txt", (err, data) => {
//     console.log(err, data.toString());
//   });
});

fs.appendFile("text2.txt", "abuzar is better", (e, data) => {
  console.log(data);
});
console.log("comepleted");
