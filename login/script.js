const username = document.querySelector("[name='username']");
const email = document.querySelector("[name='email']");
const password = document.querySelector("[name='password']");


function usernameForm() {
   if(username.value == ''){
      username.style.border= '1px solid red';
   }
   else{
      username.style.border= '1px solid green';
   }

}

////////////////////////////////////////////////////////////////
function emailForm() {
   if(email.value == ''){
      email.style.border= '1px solid red';
   }
   else{
      email.style.border= '1px solid green';
   }
}


////////////////////////////////////////////////////////////////
function passwordForm() {
   if(password.value == '' ){
      password.style.border= '1px solid red';
   }
   else{
      password.style.border= '1px solid green';
   }
 
}

////////////////////////////////
function validateForm() {
     if(username.value == ''){
        username.style.border= '1px solid red';
     }
     else{
        username.style.border= '1px solid green';
     }
     if(email.value == ''){
        email.style.border= '1px solid red';
     }
     else{
        email.style.border= '1px solid green';
     }
     if(password.value == '' ){
        password.style.border= '1px solid red';
     }
     else{
        password.style.border= '1px solid green';
     }

}

////////////////////////////////  2
const fname = document.getElementById('fname');
const mname = document.getElementById('mname');
const lname = document.getElementById('lname');

function validateName() {
   if( fname.value == "" || mname.value == "" ||lname.value ==""){
      alert("please enter a valid name");
      
   }
   else{
   
      document.getElementById('text').innerHTML= "Hello : " + fname.value +" "+ mname.value+" " +lname.value;
   }
}
////////////////////////////////
function FormName() {
   if(fname.value == ''){
      fname.style.border= '1px solid red';
   }
   else{
      fname.style.border= '1px solid green';
   }
   if(mname.value == ''){
      mname.style.border= '1px solid red';
   }
   else{
      mname.style.border= '1px solid green';
   }
   if(lname.value == '' ){
      lname.style.border= '1px solid red';
   }
   else{
      lname.style.border= '1px solid green';
   }

}    



