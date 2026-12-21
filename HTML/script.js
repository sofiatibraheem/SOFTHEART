function obtain_user_information(){

let username=document.getElementById("user_name").value;
let password=document.getElementById("our_courses").value;
alert("hello "+username+"your password is "+password);



}

document.getElementById("sign_in_btn").addEventListener("click",obtain_user_information);