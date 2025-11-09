const btnE1=document.querySelector(".btn");
const inputE1=document.getElementById("input");
const copyIconE1=document.querySelector(".fa-copy");
const alertE1=document.querySelector(".alert-container");


btnE1.addEventListener("click",()=>{
    createPassword()
});

copyIconE1.addEventListener("click",()=>{
    copyPassword()
    alertE1.classList.remove("active");
    setTimeout(()=>{
        alertE1.classList.add("active");

    },2000)
})


function createPassword(){
    const chars ="0123456789abcdefghijklmnopqrstuvwxyz!@#$%.&()_+?:[]{} ABCDEFGHIJKLMNPQUVRSTUVWXYZO";
    const passwordLength=14;
    let password="";
    for (let index=0; index<passwordLength;index++){
        const randomNum=Math.floor(Math.random()*chars.length);
        password+=chars.substring(randomNum, randomNum + 1);
        

    }
    inputE1.value=password
    alertE1.innerText=password+"copied!"

}

function copyPassword(){
    inputE1.select();
    
    navigator.clipboard.writeText(inputE1.value);
}