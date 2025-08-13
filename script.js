var a = 5;
console.log(a); // 5


// var or var same word keliye redeclared kar sekte hai 

// let or let same word keliye redeclared nhi kar sekte b/c SyntaxError aayaega and kahaye ga ki already declared hai

// const or const same word keliye redeclared nhi kar sekte b/c SyntaxError aayaega and kahaye ga ki Missing initializer aayega


// var a ;  ok 
// let a;   ok 
// const a;  SyntaxError: Missing initialize  ----> const a = 5;  ok


// var a = 5;
// a = 6;  ok

// let a = 5;
// a = 6;   ok 

// const a = 5;
// a = 6;  TypeError: Assignment to constant variable


{
    var b = 5;
}
console.log(b); // 5


{
    let d = 5;
    console.log(d);// 5
}


{
    const c = 5;
    console.log(c);// 5
}


// {
//     const e = 5;
// }
// console.log(e); // reffference error 


// {
//     let c = 5;
// }
// console.log(c); // reffference error 


function test(){
    let e = "Hello";

    if(true){
        let e = "Hi";
        console.log(e);
    }
    console.log(e);
}
test(); // Hi , Hello


// function test(){
//     var f = "Hello";
//     let g = "Bye";

//     if(true){
//         let f = "Hi";
//         var g = "GoodBye";
//         console.log(f);
//         console.log(g);
//     }
// }
// test(); // SyntaxError: g is already declared b/c var se let mai redecleard karsekte hai par let se var mai redeclared nhi kar sekte


