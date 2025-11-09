// // // // const number=9

// // // // if(number<10){
// // // //     console.log('small number')
// // // // }

// // // // else{
// // // //     console.log("Large number")
// // // // }

// // // // console.log('it is my first node app');

// // // require('./7-mind-grenede'); 

// // // const data=require('./6-alternative-floor')
// // // console.log(data)

// // const os = require('os')

// // const user=os.userInfo()
// // console.log(user)

// // console.log(`the system uptime is ${os.uptime()} seconds`)

// // const currentOS={
// //     name: os.type(),
// //     release: os.release(),
// //     Mem: os.mem(),
// //     freeMem: os.freemem(),
// // }

// // console.log(currentOS)

// const http=require('http')
// const server= http.createServer((req,res)=>{
//     if(req.url==='/'){
//         res.end('Welcome to our homepage')
//     }
//     if(req.url==='/about'){
//         res.end('here is our short History')
//     }

//     res.end(
//         `<h1>Oops!</h1>
//         <p> We can't seem to find the page you are looking for</P>
//         <a href='/'>Back home</a>`)
        
// })
// server.listen(5000) 

const _ = require('lodash')

const items = [1,[2,[3,[4]]]]
const newItems= _.flattenDeep(items);
console.log(newItems)