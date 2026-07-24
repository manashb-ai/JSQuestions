// Write a program that prints FOO BAR for numbers from 1 - 100
// If a number is divisible by 3, print FOO
// If a number is divisible by 5, print BAR
// If a number is divisible by both 3 and 5, print FOO BAR
// If a number is not divisible by 3 or 5, print the number itself

for(let i = 1; i <=100 ; i++){
    if(i%5===0 && i%3===0){
        console.log("FOO BAR")
    }
    else if(i%5===0){
        console.log("BAR")
    }
    else if (i%3===0){
        console.log("FOO")
    }
    else{
        console.log(i)
    }
}