// let arr=[34,67,45,99,100];
// console.log(arr);
// for(let i=0;i<arr.length;i++){
//     console.log(arr[i]);
// }
// let str=["kajal","blueberries","baragaon","nothappy"];
// for(let i of str){
//     console.log(i.toUpperCase());
// }
// let marks=[85,97,44,37,76,60];
//  let sum=0;
// for (let i of marks){
//    sum=sum+i;
// }
// let avg=sum/marks.length;
// console.log(avg);
// let prices=[250,645,300,900,50];
// for(let i=0;i<prices.length;i++){
//     let offer=prices[i]/10;
//     prices[i]-=offer;
//     console.log(prices[i]);
// }
let fooditems=["chips","potatoes","litchi","strawberry"];
// console.log(fooditems);
console.log(fooditems.toString());//we ca concat two arrays also and it will return new array
fooditems.unshift("kajal");
console.log(fooditems);
fooditems.shift();
console.log(fooditems);
console.log(fooditems.slice(1,3));
console.log(fooditems.splice(1,3,101));
console.log(fooditems);