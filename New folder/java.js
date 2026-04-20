// 1
let ism = "Sardor";
console.log(ism, typeof ism);

// 2
let yosh = 10;
console.log(yosh);
yosh += 5;
console.log(yosh, typeof yosh);

// 3
const PI = 3.14; // PI odatda 3.14 bo'ladi, lekin 5.13 ham xato emas
console.log(PI, typeof PI);

// 4
let a = 4, b = 5;
console.log(a + b);

// 5
let s = "matn";
let n = 5;
let bool = true;
let und;
let nul = null;
console.log(typeof s, typeof n, typeof bool, typeof und, typeof nul);

// 6
let ism2 = "Hasan ";
ism2 = "Husan";
console.log(ism2);

// 7
let yil = 2007;
let yosh2 = 2026 - yil;
console.log(yosh2);

// 8
let ism3 = "Ali";
let familiya = "Umarov";
console.log(ism3 + " " + familiya);

// 9
// XATOLI TO'G'RILANDI: Matn backtick (`) ichiga olindi
let yosh3 = 35;
console.log(`Salom, men ${ism3}man, yoshim ${yosh3}`);

// 10
let x;
console.log(x); // Natija: undefined chiqadi

// 11
let y = null;
console.log(y);

// 12
let ism4 = "Sardor";
let yosh4 = 19;
let talaba = true;
console.log(typeof ism4, typeof yosh4, typeof talaba);

// 13
let matn = "JavaScript";
console.log(matn.length);

// 14
let son = Number("25");
console.log(son);

// 15
let matn2 = String(100);
console.log(matn2);

// 16
// XATOLI TO'G'RILANDI: son4 o'rniga son2 deb yozildi (chunki son4 e'lon qilinmagan)
let son2 = 20;
let natija = son2 * 3; 
console.log(natija);

// 17
let str1 = "Hello";
let str2 = "World!";
console.log(str1 + " " + str2);

// 18
let rang = "sariq";
rang = "oq";
console.log(rang);

// 19
// XATOLI TO'G'RILANDI: Backtick (`) ishlatildi
let ism5 = "Sardor";
let fam = "Umarov";
let yosh5 = 20;
console.log(`Men ${ism5} ${fam}, yoshim ${yosh5}`);

// 20
let t = true;
let f = false;
console.log(t, f);

// 21
console.log(typeof null, typeof undefined);

// 22
console.log("Men \"JS\" ni organayapman");

// 23
let son3 = 5;
son3++;
console.log(son3);

// 24
// XATOLI TO'G'RILANDI: Backtick (`) ishlatildi
let ism6 = "Ali", yosh6 = 19, kasb = "dasturchi";
console.log(`${ism6}, ${yosh6}, ${kasb}`);

// 25
let tugilganYil = 2007;
let yosh7 = 2026 - tugilganYil;
console.log(yosh7);