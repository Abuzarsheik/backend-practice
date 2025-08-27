import path from "path"


let mypath = "C:\\Users\\abuza\\Desktop\\Web dev\\backend-practice\\practice-1\\text2.txt "

console.log(path.extname(mypath))

console.log(path.basename((mypath)))
console.log(path.dirname((mypath)))

console.log(path.join("c:/","programs\\text2.txt"))