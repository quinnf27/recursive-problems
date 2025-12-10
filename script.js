//problem 1
//This problem recursively computes the number of times "hi" appears in a string
function countHi(string){
 if (string.length < 2) {
   return 0;
 }
 if (string.substring(0, 2) === "hi") {
   return 1 + countHi(string.substring(2));
 } else {
   return countHi(string.substring(1));
 }
}

//problem 2
/*This problem uses a recursive function to generate the nth number in the 
Fibonacci sequence*/
 function fibonacci(x) {
   if(x<=1){
     return x;
   }else{
     return fibonacci(x-2) + fibonacci(x-1);
   }
 }

 //problem 3
 /*This problem involves a triangle made of blocks where the topmost row has 1 block, 
 the next row down has 2 blocks, the next row has 3 blocks, and so on.
 It computes recursively the total number of blocks in such a triangle 
 with the given number of rows.*/
 function triangle(rows){
     if(rows == 0){
         return 0;
     }else{
     return rows + triangle(rows-1);
     }
 }

 //problem 4
 /*This problem uses a recursive function to reverse a string. 
 For example, if given the input "hello," the function should return "olleh."*/
 function reverseString(string){
   if(string.length <= 1){
     return string;
   } else {
     return reverseString((string.substring(1)) + string[0]);
   }
 }

 //problem 5
 /*This problem uses a recursive function to calculate the sum of the digits 
 of a positive integer. For example, the sum of the digits of 123 should be 6 
 (1 + 2 + 3).*/


 function sumDigits(x){
   if(x<10){
     return x;
   }else{
     let f = Math.floor(x/10);
     return x % 10 + sumDigits(f);
   }
 }


 //problem 6
 /*This problem uses a recursive function to check if 
 // a given string is a palindrome (reads the same forwards and backward)*/
 function palindrome(string){
   if (string.length <= 1) {
       return true;
   }
   if (string[0] !== string[string.length - 1]) {
       return false;
   }
   return isPalindrome;
}

//problem 7
/*This problem implements a recursive binary search function that 
searches for a target value in a sorted array. If the value is found, 
it returns its index; otherwise, it returns -1. */
function recursiveBinarySearch(array, target, start = 0, end = array.length - 1) {
  if (start > end) {
    return -1;
  }

 let mid = Math.floor((start + end) / 2);

  if (array[mid] === target) {
    return mid;
  } else if (target < array[mid]) {
    return recursiveBinarySearch(array, target, start, mid - 1);
  } else {
    return recursiveBinarySearch(array, target, mid + 1, end);
  }
}
