
// 1
function reverseArray(arr) {
  arr.reverse();
  return arr;
}
const input1 = [1, 2, 3, 4, 5];
console.log("1. Massivni aylantirish:", reverseArray(input1));





// 2
function convertToUpperCase(str) {
  return str.toUpperCase();
}

const input2 = "hello";
console.log("2. Katta harflarga o'tkazish:", convertToUpperCase(input2));




// 3
function addElementToArray(arr, element) {
  arr.push(element);
  return arr;
}
const input3 = [1, 2, 3];
console.log("3. Element qo'shish:", addElementToArray(input3, 4));




// 4
function getArrayLength(arr) {
  return arr.length;
}
const input4 = [7, 8, 9];
console.log("4. Massiv uzunligi:", getArrayLength(input4));





// 5
function replaceSubstring(str, searchValue, replaceValue) {
  return str.replace(searchValue, replaceValue);
}
const input5 = "Hello world";
console.log("5. Belgini almashtirish:", replaceSubstring(input5, "world", "JavaScript"));





// 6
function getFirstElement(arr) {
  return arr[0];
}
const input6 = [4, 5, 6];
console.log("6. Birinchi element:", getFirstElement(input6));




// 7
function getStringLength(str) {
  return str.length;
}
const input7 = "uzbekistan";
console.log("7. String uzunligini topish:", getStringLength(input7));




// 8 
function addElementToBeginning(arr, element) {
  arr.unshift(element);
  return arr;
}
const input8 = [2, 3, 4];
console.log("8. Elementni massiv boshiga qo'shish:", addElementToBeginning(input8, 1));




// 9
function convertToLowerCase(str) {
  return str.toLowerCase();
}
const input9 = "JAVASCRIPT";
console.log("9. Kichik harflarga o'tkazish:", convertToLowerCase(input9));



// 10
function arrayToString(arr) {
  return arr.join();
}
const input10 = ["apple", "banana", "cherry"];
console.log("10. Arrayni stringga aylantirish:", arrayToString(input10));





// 2 
function splitStringToArray(str, separator) {
  return str.split(separator);
}
const input2_str = "apple,banana,cherry";
console.log("2. Stringni bo'lib olish:", splitStringToArray(input2_str, ','));



// 3
function findValueInArray(arr, valueToFind) {
  return arr.includes(valueToFind);
}
const input3_arr = [1, 2, 3, 4, 5];
const searchValue3 = 3;
console.log("3. Massivdagi qiymatni qidirish:", findValueInArray(input3_arr, searchValue3));


// 4
function getSubstring(str, startIndex, endIndex) {
  return str.substring(startIndex, endIndex);
}
const input4_str = "Javascript";
const startIndex4 = 0;
const endIndex4 = 4;
console.log("4. Stringning bir qismini olish:", getSubstring(input4_str, startIndex4, endIndex4));


// 5
function findEvenNumbers(arr) {
  return arr.filter(number => number % 2 === 0);
}
const input5_arr = [1, 2, 3, 4, 5, 6];
console.log("5. Massivdagi juft sonlarni topish:", findEvenNumbers(input5_arr));




// 6
function containsSubstring(str, substring) {
  return str.includes(substring);
}
const input6_str = "hello world";
const search6 = "world";
console.log("6. Наличие подстроки:", containsSubstring(input6_str, search6));

