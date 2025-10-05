// const student = {
//     fullName: "Kajal Sharma",
//     marks: 94.4,
//     printMarks: function () {
//         console.log("marks =", this.marks);
//     }
// }
// class ToyotaCar{
//    constructor(brand,mileage){
//       this.brand=brand;
//       this.mileage=mileage;
//    }
//      start(){
//         console.log("start");
//      }
//      stop(){
//         console.log("stop");
//      }
//      setbrand(brand){
//       this.brand = brand;
//      }
// }
//     let fortuner = new ToyotaCar("fortuner",10);
//     console.log(fortuner)

// class Person{
//  eat(){
//    console.log("i am eating");
//  }
//  sleep(){
//    console.log("i am sleeping");
//  }
// }
// class Engineer extends Person{
//    work(){
//       console.log("solve problems,build something");
//    }
// }
// let kjl = new Engineer();
// kjl.eat();
// kjl.work();
// kjl.sleep();

// class Animal{
//    Sound(){
//       console.log("all animals produce sound");
//    }
//    CanFly(){
//       console.log("Animals dont fly");
//    }
// }
// class Dog extends Animal{
//    Eat(){
//       console.log("Dog is vegetarian");
//    }
// }
// let dg = new Dog();
// dg.Sound();
// dg.Eat();
// dg.CanFly();

class Person{
   constructor(){
      console.log("enter parent constructor");
      this.species="homo saphiens";
   }
   eat(){
      console.log("eat");
   }
}
class Engineer extends Person{
  constructor(branch){
   console.log("enter child constructor");
   super();
   this.branch=branch;
   console.log("exit child constructor");
  }
  work(){
   console.log("solve problems,build something");
  }
}
let engObj = new Engineer("chemical engg");
