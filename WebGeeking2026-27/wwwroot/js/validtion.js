function validate() {
    var fname = fnameOk();//check if first name is ok
    var lname = lnameOk();//check if last name is ok
    var result = fname && lname;

    if (result) {
        alert("Validation Ok");
       
    }
    return false
}

function fnameOk() {
    var fname = document.getElementById("fname");
    if (fname.value.length == 0) {
        alert("חסר שם פרטי");
        fname.style.borderColor = "red";
        return false;
    }
    return true;
}

function lnameOk() {
    var lname = document.getElementById("lname");
    if (lname.value.length == 0) {
        alert("חסר שם משפחה");
        lname.style.borderColor = "red";
        return false;
    }
    return true;
}

alert("Hello from javascript file");
function emailOk() {
    var email = document.getElementById("email");
    if (email.value.length == 0) {
        alert("חסר אימייל");
        email.style.borderColor = "red";
        return false;
    }
    return true;
}



