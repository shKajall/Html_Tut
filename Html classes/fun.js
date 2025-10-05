// function myfun(){
//     console.log("i am learning js");
//     console.log("hii everyoone");
// }
// for(let i=0;i<5;i++){
//     myfun();
// }
// function fun(msg){//parameter is in declaartion
//     console.log(msg);
// }
// fun("I love js");//argument used when calling


// function add(num1,num2){
//      sum=num1+num2;
//      console.log("before return");
//      return sum;
//      console.log("after return");
// }
// let value=add(12,20);
// console.log(value);
// function sum(a,b){
//     return a+b;
// }
// console.log(sum(2,4));
// const arrowsum=(a,b) => {
//     console.log(a+b);
// }
// arrowsum(12,4);
// function countvowels(str){
//     let count=0;
//     for(let i of str){
//     if(i==="a"|i==="e"|i==="i"|i==="o"|i==="u"){
//         count++;
//     }
// }
// console.log(count);
// }
// countvowels("ramesh");
// let arrowcount=(str) => {
//      let count=0;
//     for(let i of str){
//     if(i==="a"|i==="e"|i==="i"|i==="o"|i==="u"){
//         count++;
//     }
// }
// console.log(count);
// }
// arrowcount("kanchan");
// let arr=[5,7,8,3];
// arr.forEach(function printVal(val){
//  console.log(val);
// }
// )
// let arr=[1,2,3,4,5];
// arr.forEach((val)=>{
//     console.log(val);
// });//higher oreder fun or method are those who take functions as parameters or return any function as a value
// let arr=[1,2,3,4,5];
// arr.forEach((val)=>{
//     let sq=val*val;
//     console.log(sq);
// })
//MAP FUNCTION
// let arr=[1,3,4,5,2];
// // arr.map((val)=>{
// //     console.log(val);
// // });
// let newarr=arr.filter((val)=>{
//     return val%2===0;
// })
// console.log(newarr);
// const output=arr.reduce((res,curr)=>{
//     return res+curr;
// })
// console.log(output);
// const largnum=arr.reduce((prev,curr)=>{
//     return prev> curr ? prev : curr;
// });
// console.log(largnum);
// let marks=[90,76,78,45,99,81,100,98,23];
// let res=marks.filter((val)=>{
//     return val>=90;
// });
// console.log(res);
let n=prompt("enter a number: ");
let arr=[];
for(let i=1;i<=n;i++){
    arr[i-1]=i;
}
console.log(arr);
let output=arr.reduce((prev,curr)=>{
    return prev+curr;
})
console.log(output);
let prod = arr.reduce((res,curr)=>{
    return res*curr;
})
console.log(prod);