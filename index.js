//1
// let str = prompt("enter the sentence");
// let newStr = str
//   ?.split(" ")
//   .filter((word) => word.split("").every((e) => !isNaN(Number(e))));
// console.log(newStr);

//2
// let str = prompt("enter the sentence");
// let newStr = str
//   ?.split(" ")
//   .map((word) => word.split("").reverse().join(""))
//   .join(" ");
// console.log(newStr);

//3
// let str = prompt("enter the sentence");
// let newStr = str
//   ?.split(" ")
//   .map((word) =>
//     word
//       .split("")
//       .map((char, index) => (index === 0 ? char.toUpperCase() : char))
//       .join("")
//   )
//   .join(" ");
// console.log(newStr);

//4
// let str = prompt("enter the sentence");
// let wordsArr = str?.split(" ");

// function isVowel(char) {
//   return "aeiouAEIOU".includes(char);
// }
// let result = wordsArr.map((word) => ({
//   word,
//   vowels: word.split("").filter(isVowel).length,
// }));

// console.log(result);
