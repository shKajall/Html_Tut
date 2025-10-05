// Callbacks
// setTimeout(()=> {
//     console.log("hello");
// },4000);
// const hello = () => {
//     console.log("hello");
// };
// setTimeout(hello,3000);
// function getData(dataId, getNextData){
//     setTimeout(() => {
//      console.log("data =>",dataId);
//      if(getNextData){
//        getNextData();
//      }
//     },5000);
// }
// getData(1,() => {
//     getData(2,() => {
//         getData(3);
//     });
// })
//Promise
// let promise = new Promise((resolve,reject) => {
//     console.log("I am kajal");
//     // reject("some error")
// })
// function getData(dataId,getNextData){
//     return new Promise((resolve,reject) => {
//         setTimeout(() => {
//             console.log("data =>",dataId);
//             resolve("success");
//             // reject("error");
//             if(getNextData){
//                 getNextData();
//             }
//         }, 5000);
//     })
// }
// // Promise Chain
// getData(1)
// .then((res) => {
// return getData(2);
// })
// .then((res) => {
//     return getData(3)
// })
// .then((res) => {
//     console.log(res);
// });

// const getPromise = () => {
//    return new Promise((resolve,reject) => {
//         console.log("I am a promise");
//         // resolve("success");
//         reject("error");
//     })
// }
// let promise = getPromise();
// promise.then(() => {
//     console.log("promise fulfilled");
// });
// promise.catch(() => {
//     console.log("promise not fulfilled");
// });
// promises
//   function asyncFunc1() {
//     return new Promise((resolve,reject) => {
//         setTimeout(() => {
//             console.log("some data1");
//             resolve("success");
//         }, 4000);
//     });
//  }
//  function asyncFunc2() {
//     return new Promise((resolve,reject) => {
//         setTimeout(() => {
//             console.log("some data2");
//             resolve("success");
//         }, 6000);
//     });
//  }
 
//  console.log("fetching data1")
// asyncFunc1().then((res) => {
//     console.log(res);
//  console.log("fetching data2");
// asyncFunc2().then((res) => {
//     console.log(res);
// });
// });

//async function
function api(){
    return new Promise((resolve, reject) => {
    setTimeout(() => {
console.log("weather data");
resolve(200);
    },2000);
    });
}
async function getWeatherData(){
    await api();
    await api();
}
function getData(dataId){
    return new Promise((resolve, reject) => {
        console.log("data", dataId);
        resolve("success");
    },2000);
}



