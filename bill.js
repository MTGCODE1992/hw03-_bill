// bill.js - ანგარიშის გაყოფა მეგობრებზე

const billText = "87";
const friends = 4;
const wallet = 25;

// Number() ტექსტ "87"-ს რიცხვად აქცევს
const bill = Number(billText);

// % აჩვენებს ნაშთს რომლის თანაბრად გაყოფა შეუძლებელია.
const leftover = bill % friends; 

// (bill - leftover) / friends ყოველთვის მთელი რიცხვია 
const share = (bill - leftover) / friends; 

// Number("ten") → NaN: "ten" არ არის რიცხვითი ტექსტი.
const notANumber = Number("ten");


console.log("ანგარიში 87-ის ტოლია:", bill === 87); 
console.log("ნაშთი 3-ის ტოლია:", leftover === 3); 
console.log("წილი 21-ის ტოლია:", share === 21); 


console.log('Number("ten") NaN-ია:', Number.isNaN(notANumber)); // true

// ორი პირობა &&-ით: საფულეში საკმარისია და ანგარიში > 0.
const canPay = wallet >= share && bill > 0;
console.log("გადახდა შესაძლებელია:", canPay); // true

// %-ით ვამოწმებთ: ნაშთი 0 → ლუწი, 1 → კენტი.
const friendsAreEven = friends % 2 === 0;
console.log("მეგობრების რაოდენობა ლუწია:", friendsAreEven); 

// საბოლოო შედეგები
console.log("ანგარიში:", bill);
console.log("მეგობრები:", friends);
console.log("თითოეული იხდის:", share);
console.log("ნაშთი:", leftover);
