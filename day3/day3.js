// function func(name, callback){
//     console.log('hello '+name);
//     callback();
// }
// function func2(){
//     console.log('End')
// }

// func("Rano",func2)

// class A{
//     constructor(name){
//         this.name=name
//     }

//     hello(){
//         console.log(this.name)
//     }
// }

// let a= new A('rano')

// a.hello()

// const users = [

//   { id: 1, name: "Alice", age: 22, isActive: true, purchases: [120, 80, 50] },

//   { id: 2, name: "Bob", age: 17, isActive: true, purchases: [20, 30] },

//   { id: 3, name: "Charlie", age: 25, isActive: false, purchases: [200, 150] },

//   { id: 4, name: "David", age: 30, isActive: true, purchases: [] }

// ];
 
// // are active
// let active= users.filter(u=> u.isActive)
// console.log("are active:")
// console.log(active)

// // are 18 or older
// let age= users.filter(u=> u.age>=18)
// console.log("are 18 or older:")
// console.log(age)
// // fetch the top user
// let top= users.filter(u=>u.id===1)
// console.log("top user:")
// console.log(top)


let s=(a)=>console.log(a*a)

s(5)