let btn1 = document.querySelector("#btn1");
// btn1.onclick = (evt) => {
//     console.log(evt.type);
//      console.log(evt.target);
//       console.log(evt.clientX, evt.clientY);
// };
btn1.addEventListener("click",(evt) => {
    console.log("this is first handler");
});
btn1.addEventListener("click", () => {
    console.log("this is second event handler");
});
const handler3 = () => {
    console.log("this is third handler");
}
btn1.addEventListener("click",handler3);
btn1.addEventListener("click",() => {
    console.log("this is fouth handler");
});
btn1.removeEventListener("click",(handler3));
 

