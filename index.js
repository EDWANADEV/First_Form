var form=document.getElementById("form")
var contenue =document.querySelector(".on")
var indication =document.querySelector(".a")
var prenom=document.querySelector("#prenom")
var last_name=document.querySelector(".last_name")
var email=document.querySelector("#email")
var Email=document.querySelector(".Email")
var password=document.querySelector("#password")
var secur=document.querySelector(".secur")

form.addEventListener("submit",function(e){
    e.preventDefault()
    if(prenom.value==""){
       last_name.innerText="Veillez renseigner ce champ"
       prenom.style.border="1px solid red"
    }
})
prenom.addEventListener("keydown", function(){
   last_name.innerText=""
    prenom.style.border="none"
})

form.addEventListener("submit",function(e){
    e.preventDefault()
    if(email.value==""){
        Email.innerText="Veillez renseigner ce champ"
       email.style.border="1px solid red"
    }
})
email.addEventListener("keydown", function(){
    Email.innerText=""
    email.style.border="none"
})

form.addEventListener("submit",function(e){
    e.preventDefault()
    if(password.value==""){
        secur.innerText="Veillez renseigner ce champ"
       password.style.border="1px solid red"
    }
})
password.addEventListener("keydown", function(){
    secur.innerText=""
    password.style.border="none"
})

form.addEventListener("submit",function(e){
    e.preventDefault()
    if(contenue.value==""){
        indication.innerText="Veillez renseigner ce champ"
       contenue.style.border="1px solid red"
    }
})
contenue.addEventListener("keydown", function(){
    indication.innerText=""
    contenue.style.border="none"
})