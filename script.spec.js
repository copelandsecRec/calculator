// require function is the connection point to the functions in the js file. The tests below will look to it and find the export.modules which points directly to the functions and shares them outside of the doc
const operations = require("./script");

// Each function needs a describe function; describe(altName, func)
// Inside describe are all the test functions; test(description, fun, timeout). can be chained with skip for temporary isolation or exclusion
// Inside each test there is an expect method; expect() check that values meet conditions
describe("Addition", ()=>{
    test("adds positive constants", ()=>{
        expect(operations.Additon(1, 1)).toBe(2);
    });
    test("Returns zero when adding zeros",()=>{
        expect(operations.Additon(0,0)).toBe(0);
    });
    test("The sum grows when adding a positive to a negative",()=>{
        expect(operations.Additon(-2,4)).toBe(2);
    });
    test("The sum shrinks when adding two negatives",()=>{
        expect(operations.Additon(-1,-1)).toBe(-2);
    });
});


describe("Subtraction",()=>{
    test("Subtracts a positive constant from another",()=>{
        expect(operations["Subtraction"](5,4)).toBe(1);
    });
    test("Flips the operator to positive when operand two is negative",()=>{
        expect(operations["Subtraction"](2,-2)).toBe(4);
    });
    test("Subtracts values from zero",()=>{
        expect(operations["Subtraction"](0,10)).toBe(-10);
    });
    test("Shrinks more when subtracting a postive int from a negative",()=>{
        expect(operations["Subtraction"](-10,10)).toBe(-20);
    });
});

describe("Multiplication",()=>{
    test((""),()=>{
        expect().toBe();
    })

})