// * ozgaruvchi olma 4500 won, banan 5000 won,olma va banan narxini qoshib natija ildizdan chiqsin
// olma=(a)
// banan=(b)
// let a = 4500
// let b =5000
// let c
// console.log(Math.sqrt(a+b))

// * (2) ozgaruvchi muddati kam qolgan tovar 97.5 wonni pastga yaxlitlab,
//  yangi kelgan tovar 97.9 wonni tepaga yaxlitlab,chiqgan umumiy natijani darajaga oshir
// let a = 97.5
// let b = 97.9
// console.log(Math.ceil(a))
// console.log(Math.floor(b))
// console.log(Math.pow(195,2))

// *(3) ozgaruvchi yosh =18, ozgaruvchi xolati= soglom ,natija armiyaga borish kerak,
// songgi natija (ariza bekor qilinsin)
// let age=19
// let xolati="soglom"
// if (age>18 && "soglom"){
//     console.log("armiyaga borishga ruxsat")}
//    else {
//     console.log("ariza bekor qilinsin")
//    }

//  *(4) ozgaruvchi ishchining oyligi 234556.230 won,oylikni tepaga yaxlitlab
//  natijani 2 ta kasr bilan korsat
// let oylik= 234556.230
// let c=234557
// console.log(Math.ceil(234556.230))
// console.log(c.toFixed(2))

// *(5)ish beradigan samushil 2ta lekin itan xarxil ozgaruvchi 1iltan=150.415won,
// ozgaruvchi 2iltan=120.312 won, ikkalasini tepaga yaxlitlab natijani kub ildiz ostida chiqaring
// iltan1(a)
// iltan2(b)
// let a=150.415
// let b=120.312
// console.log(Math.ceil(a))
// console.log(Math.ceil(b))
// let umumiy=272
// console.log(Math.cbrt(umumiy))
// let age=11
// if (age>19){
//     console.log(`balogatga yetgan`)
// }else{
//     console.log(`balogatga yetmagan`)
// }

// kitob narxi 10 999 sum daftar 4 800 sum ikkalasini qoshib ildiz ostiga olaman va natijani yuqoriga yaxlitla 2 ga kopaytiraman

// let a=10999
// let b= 4800
// let c= a+b
// console.log((Math.ceil(Math.sqrt(c)))* 2)

// Sonning  juft  yoki  toqligini  aniqlang.  Agar  juft bo'lsa 'juft' so'zini return qiling. Agar toq bo'lsa 'toq' so'zini return qiling.

// let a=19
// if (a%2==0){
//     console.log("juft")
// }
// else{
//     console.log("toq")
// }
// function jufttoq(a) {
//     if(a%2==0){
//         return("juft")
//     }else{
//         return("toq")
//     }

// }
// // let result=jufttoq(100)
// console.log(jufttoq(111))

// let a=250;
// let b=190;
// let c=150;
// let d=120;

//

// let ssd=`bo'lajak dasturchilar`
// console.log(ssd.length)
// console.log(ssd.indexOf(`bo'lajak`,0))
// console.log(ssd.includes(`dasturchilar`))
// console.log(ssd[0])

// let metro=4000
// let age=447;
// if(age>=0 && age<=7){
//      console.log("bepul")
// }else if(age>=7 && age<18){
//      console.log("50% chegirma")
// } else if (age>=18 && age<100){
//      console.log("100% tolaydi")
// }else{
//      console.log("error")
// }

// let stringdata = "Future Devolepers  devolepers devolepers";
// let result = stringdata.replace(/devolepers/gi , "Coder")
// console.log(result);

// console.log(stringdata.toUpperCase());
// console.log(stringdata.toLowerCase());
//  let student = ["Jec","Martin","Lolo"];
//  console.log(student);
//

// let student=[1,2,3,4,5,6,7,8,9]
//   let juft= student.filter((n)=> n%2 !=0)
//   console.log(juft);

// let students= [
//   {id:1 ,name:"anvarjon", age:23, status:"student"},
//   {id:2 ,name:"jec", age:25, status:"student"},
//   {id:3 ,name:"jek", age:34, status:"student"},

// ]
// // console.log(students.filter((st)=> st.name==="jec"));
//  let result = students.find((st)=> st.id=2)
//  console.log(result);

// let number= [1,2,3,4]
// let result=number.reduce((acc,n) => acc+n,0)
// console.log(result);

// let user={name:"abduqodir", age:23, }
// let copy={... user,lang:"uzbek"}
// console.log(copy);

//
// function qosh(a,b,c){
//     return a+b+c;
// }
// let sonlar=[1,2,3];
// console.log(qosh(... sonlar));

// let user ={
// name: "anvarjon",
// age : 22,
// lang : "uzbek"

// }
// console.log(user.lang);

// let user={name: "anvarjon",age : 22,lang : "uzbek"}
// let { name , age }= user
// console.log(name);

//
// let { name, ...other } = { name: "anvarjon", age: 24, id: 256374 };
// console.log(other);

// let copy = { ...user, lang: "uzbek" };
// console.log(copy);
// function raqamlar(...number) {
//   return number.reduce((acc, n) => acc + n, 0);
// }

// let result = raqamlar(1, 2, 3, 4, 5);
// console.log(result);

// let student = ["anvarjon", "jec", "sara"];
// let prafessr = ["kim", "pag", "li"];

// console.log(student.concat(prafessr));
// let result = student.shift("asror");
// console.log(student);
// let user = { name: "anvarjon", age: 24 };
// console.log(Object.entries(user));
//
// function step() {
//   console.log("one step");
// }
// for (let i = 0; i <= 10; i++) {
//   step();
// }
let i = 1;
while (i <= 5) {
  console.log(i);
  i++;
}
