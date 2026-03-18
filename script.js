let form=document.getElementById("reg_form");

let name=document.getElementById("name");

let email=document.getElementById("email");

let age=document.getElementById("age");

let DOB=document.getElementById("dob");

let gender=document.getElementsByName("Gender");

let files=document.getElementById("file");

let color=document.getElementById("favorite_color");

let phone=document.getElementById("phone");

let position=document.getElementById("position");

let salaryRange=document.getElementById("range");

let month=document.getElementById("month");

let week=document.getElementById("week");

let time=document.getElementById("time");

let dataTime=document.getElementById("datetime");

let FacebookUrl=document.getElementById("facebook");

let password=document.getElementById("password");
let confirmPassword=document.getElementById("confirm_password");

let terms=document.getElementById("terms");

let reset=document.getElementById("reset");

let submit=document.getElementById("submit");

let saveInfo=document.getElementById("save");


form.addEventListener("submit",(e)=>{
    e.preventDefault();

    if(name.value==""){
        alert("Name is required");
        return;
    }

    if(email.value==""){
        alert("Email is required");
        return;
    }

    if(age.value==""){
        alert("Age is required");
        return;
    }

    if(DOB.value==""){
        alert("DOB is required");
        return;
    }

    if(gender[0].checked==false && gender[1].checked==false && gender[2].checked==false){
        alert("Gender is required");
        return;
    }

    if(files.value==""){
        alert("Files is required");
        return;
    }   

    if(color.value==""){
        alert("Favorite color is required");
        return;
    }   


    if(phone.value==""){
        alert("Phone number is required");
        return;
    }

    if(isNaN(phone.value)){
        alert("Phone number should be a number");
        return;
    }


    if(position.value==""){
        alert("Position is required");
        return;
    }

    if(salaryRange.value==""){
        alert("Salary range is required");
        return;
    }

    if(month.value==""){
        alert("Month is required");
        return;
    }

    if(week.value==""){
        alert("Week is required");
        return;
    }

    if(time.value==""){
        alert("Time is required");
        return;
    }

    if(dataTime.value==""){
        alert("Date and time is required");
        return;
    }

    if(FacebookUrl.value==""){
        alert("Facebook URL is required");
        return;
    }

    if(password.value==""){
        alert("Password is required");
        return;
    }

    if(confirmPassword.value==""){
        alert("Confirm password is required");
        return;
    }

    if(password.value!=confirmPassword.value){
        alert("Password and confirm password must be same");
        return;
    }

    if(terms.checked==false){
        alert("You must agree to the terms and conditions");
        return;
    }

    alert("Form submitted successfully");

    window.location.href="thankyou.html";

});