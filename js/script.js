document.getElementById("studentForm").addEventListener("submit"),function(e){
    e.preventDefault();
}

let Name= document.getElementById("name").value;
let age = document.getElementById("age").value;
let email = document.getElementById("email").value;
let m1 = document.getElementById("mark1").value;
let m2 = document.getElementById("mark2").value;
let m3 = document.getElementById("mark3").value;
let password = document.getElementById("password").value;
let confirmPassword = document.getElementById("confirmPassword").value;


let nameError = document.getElementById("nameError");
let ageError = document.getElementById("ageError");
let emailError = document.getElementById("emailError");
let mark1Error = document.getElementById("mark1Error");
let mark2Error = document.getElementById("mark2Error");
let mark3Error = document.getElementById("mark3Error");
let passwordError = document.getElementById("passwordError");
let confirmError = document.getElementById("confirmError");
let successMsg = document.getElementById("successMsg");


let isvalid = true;

if (Name === "" || Name.length<3){
    nameError.innerText = "minimum 3 characters required";
    isvalid = false;
}else{
    for( let i=0; i<Name.length; i++){
        let ch = Name[i];

        if(!(ch >='A' && ch<='Z') && !(ch>='a' && ch<='z')){
            nameError.innerText = "Name can be only alphabet";
            isvalid = false;
        }
    }
}

if (age === ""){
    ageError.innerText = "Age must not be empty";
    isvalid = false;
}else if(isNaN(age)){
    ageError.innerText= "Age must be a number";
    isvalid = false;
}else if (age<18 || age>30){
    ageError.innerText = "Age must be between 18 and 30";
    isvalid = false;
}

if (email ===""){
    emailError.innerText = "Email must not be empty"
    isvalid =false;
}else {
    let atFound = false;
    let dotFound = false;

    for (let i=0; i<email.length;i++){
        if (email[i]===' '){
            emailError.innerText = "Email must not contaion spaces";
            isvalid =false;
            break;
        }
        if (email[i]==='@') atFound =true;
        if (email[i]==='.') dotFound = true;
    }

    if(!atFound || !dotFound){
        emailError.innerText = "Email must contain @ and .";
        isvalid = false;
    }
}


function checkMark(mark,errorSpan){
    if (mark ===""){
        errorSpan.innerText ="Mark must not be empty";
        isvalid = false;
    } else if(isNaN(mark)){
        errorSpan.innerText = "Mark must be a number";
        isvalid = false;
    } else if (mark <0 || mark>100){
        errorSpan.innerText = "Mark must be between 0 and 100";
        isvalid = false;
    }

    }

    checkMark(m1, mark1Error);
    checkMark(m2,mark2Error);
    checkMark(m3,mark3Error);


if (password ===""){
    passwordError.innerText = "Password not be empty";
    isvalid = false;
}else if(password.length < 6){
    passwordError.innerText = "Password length must be greater than 6";
    isvalid = false;
}

if (confirmPassword===""){
    confirmError.innerText = "confirm password required";
    isvalid = false;
}else if(password !==confirmPassword){
    confirmError.innerText = "Passwords do not match";
    isvalid = false;
}

if (!isvalid) return;

m1 = Number(m1);
m2 = Number(m2);
m3 = Number(m3);

let total = m1+m2+m3;
let percentage = (total/300)*100;
let result;
if (m1>=40 && m2>=40 && m3>=40){
    result = "Pass";
} else {
    result = "Fail";
}

let grade;
if (percentage >= 75){
    grade = "Grade A";
} else if (percentage >=60){
    grade = "Grade B";
}else if (percentage >=40){
    grade = "Fail";
}

let eligibility;
if (age >= 18 && age <=30){
    eligibility = "Eligible";
} else {
    eligibility = "Not Eligible";
}

document.getElementById("successMsg").innerText = "Registration Successful";
document.getElementById("dName").innerText = Name.value;
document.getElementById("dAge").innerText = age;
document.getElementById("dEmail").innerText = email.value;
document.getElementById("dTotal").innerText = total;
document.getElementById("dPercentage").innerText = percentage+"%";
document.getElementById("dResult").innerText = result;
document.getElementById("dGrade").innerText = grade;
document.getElementById("dEligibility").innerText = eligibilty;





