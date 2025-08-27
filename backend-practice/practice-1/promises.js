import fs from "fs/promises";

let b = await fs.writeFile("text2.txt", "amazing work");
let c = await fs.appendFile("text2.txt"," by abuzar")
let a = await fs.readFile("text2.txt");

console.log(b, a.toString(),c);
