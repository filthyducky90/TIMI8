//  Búið til breytu sem heitir test og hefur gildi "test"
const test = "test";
console.log(test)

// Búið til breytu sem heitir myNumber og hefur gildi 15
const myNumber = 15;
console.log(myNumber)

// Búið til breytu sem heitir myFloatNum og hefur gildi 5.99
const myFloatNum = 5.99;
console.log(myFloatNum)

// Búið til breytu sem heitir letterD og hefur gildi "D"
const letterD = "D";
console.log(letterD)
// Búið til breytu sem heitir trueBool og hefur gildi true
var trueBool = true;
console.log(trueBool)


// Búið til breytu sem heitir helloText og hefur gildi "Hello"
let helloText = "Hello";
console.log(helloText)

// Búið til breytu sem heitir myString og hefur gildi "Hello, world!"
let myString = "Hello, world!"
console.log(myString)

// Búið til breytu sem sameina myNumber og myFloatNum og hefur gildi 20.99
let bothNumbers = myNumber + myFloatNum;
console.log(bothNumbers)

// Búið til breytu sem sameina letterD og myText og hefur gildi "DHello"
let myLetterText = letterD + helloText;
console.log(myLetterText)


// Notið Rökvirkja til að breyta trueBool í false
console.log(!trueBool)
 
//// ---> Samanburðarvirkjar (Comparison operators) <--- ///

/// Notið equal to (==) til að bera saman myNumber við eitthvað til að fá true
console.log(myNumber == 15)

/// Notið strict equal to (===) til að bera saman myNumber við eitthvað til að fá true
console.log(myNumber === 15)


/// Notið not equal to (!=) til að bera saman myNumber við eitthvað til að fá false
console.log(myNumber != 15)

/// Notið strict not equal to (!==) til að bera saman myNumber við eitthvað til að fá false
console.log(myNumber != 15)

/// Notið greater than (>) og berið 2 breytur saman til að fá true
console.log(myNumber > myFloatNum)

/// Notið less than (<) og berið 2 breytur saman til að fá false
console.log(myNumber < myFloatNum)

/// Notið greater or equal to (>=) og berið 2 breytur saman til að fá true
console.log(myNumber >= myFloatNum)

/// Notið less or equal to (<=) og berið 2 breytur saman til að fá true
console.log(myFloatNum <= myNumber)

//// ---> Rökvirkjar (Logical operators) <--- ///

/// Notið and (&&) og berið 2 breytur saman til að fá false
let isChecking1 = true
let isChecking2 = false
let showCheck = isChecking1 && isChecking2
console.log(showCheck)

/// Notið or (||) og berið 2 breytur saman til að fá true
showCheck = isChecking1 || isChecking2
console.log(showCheck)

/// Notið not (!) og berið 1 breytu saman til að fá false
console.log(!isChecking1)
