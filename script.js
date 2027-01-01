"use strict";

//Object containing all the mathematical operations needed for each operator
const operations = {
    "Addition":(...nums)=>{
        return nums.reduce((a, b)=>{ return a + b});
    },
    "Subtraction":(...nums)=>{
        return nums.reduce((a, b)=>{ return a - b});
    },
    "Multiplication":()=>{},
    "Division":()=>{},
};


//test function outputs
console.log(operations["Subtraction"](0, -1));








// Do not edit below this line
module.exports = {
    "Additon": operations["Addition"],
    "Subtraction": operations["Subtraction"],
    "Division": operations["Division"],
    "Multiplication": operations["Multiplication"],

};