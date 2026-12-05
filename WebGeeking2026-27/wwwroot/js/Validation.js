
window.onload = pageInitilize;

// Initialize all select elements
function pageInitilize() {
    mobilePrefInitilize();
    dayInitilize();
    monthInitilize();
    yearInitilize();
}

// Initialize phone prefixes
function mobilePrefInitilize() {
    var prefs = ["050", "052", "053", "054"];
    var mPref = document.getElementById("prefix");

    for (var i = 0; i < prefs.length; i++) {
        var option = document.createElement("option");
        option.value = prefs[i];
        option.text = prefs[i];
        mPref.appendChild(option);
    }
}

// Initialize days
function dayInitilize() {
    var bDay = document.getElementById("day");

    for (var i = 1; i <= 31; i++) {
        var option = document.createElement("option");
        option.value = i;
        option.text = i;
        bDay.appendChild(option);
    }
}

// Initialize months
function monthInitilize() {
    var bMonth = document.getElementById("month");

    for (var i = 1; i <= 12; i++) {
        var option = document.createElement("option");
        option.value = i;
        option.text = i;
        bMonth.appendChild(option);
    }
}

// Initialize years
function yearInitilize() {
    var bYear = document.getElementById("year");

    var currentYear = new Date().getFullYear();

    for (var i = currentYear; i >= 1900; i--) {
        var option = document.createElement("option");
        option.value = i;
        option.text = i;
        bYear.appendChild(option);
    }
}

// Show or hide password
function showPassword() {
    var pass = document.getElementById("uPass");

    if (pass.type === "password") {
        pass.type = "text";
    }
    else {
        pass.type = "password";
    }
}

// Main validation function
function validate() {

    var fname = fNameOk();
    var lname = lNameOk();
    var email = emailOk();
    var password = passwordOk();
    var confirmPassword = confirmPasswordOk();
    var phone = phoneOk();
    var date = dateOk();
    var gender = genderOk();
    var terms = termsOk();

    var result = fname && lname && email && password &&
        confirmPassword && phone && date && gender && terms;

    return result;
}

// Reset error
function resetError(controlName) {

    var control = document.getElementById(controlName);
    var errorControl = document.getElementById(controlName + "_error");

    if (control != null) {
        control.style.borderColor = "";
    }

    if (errorControl != null) {
        errorControl.innerHTML = "";
    }
}

// Show error
function showError(controlName, errorMessage) {

    var control = document.getElementById(controlName);
    var errorControl = document.getElementById(controlName + "_error");

    if (control != null) {
        control.style.borderColor = "Red";
    }

    if (errorControl != null) {
        errorControl.innerHTML = errorMessage;
    }
}

// First name validation
function fNameOk() {

    var fname = document.getElementById("fName");

    resetError("fName");

    if (fname.value.trim().length == 0) {
        showError("fName", "חסר שם פרטי!");
        return false;
    }

    if (!/^[a-zA-Zא-ת\s]+$/.test(fname.value.trim())) {
        showError("fName", "שם פרטי יכול להכיל אותיות בלבד!");
        return false;
    }

    return true;
}

// Last name validation
function lNameOk() {

    var lname = document.getElementById("lName");

    resetError("lName");

    if (lname.value.trim().length == 0) {
        showError("lName", "חסר שם משפחה!");
        return false;
    }

    if (!/^[a-zA-Zא-ת\s]+$/.test(lname.value.trim())) {
        showError("lName", "שם משפחה יכול להכיל אותיות בלבד!");
        return false;
    }

    return true;
}

// Email validation
function emailOk() {

    var email = document.getElementById("uEmail");

    resetError("uEmail");

    if (email.value.trim().length == 0) {
        showError("uEmail", "חסר אימייל!");
        return false;
    }

    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.value.trim())) {
        showError("uEmail", "כתובת אימייל לא תקינה!");
        return false;
    }

    return true;
}

// Password validation
function passwordOk() {

    var password = document.getElementById("uPass");

    resetError("uPass");

    if (password.value.length == 0) {
        showError("uPass", "חסרה סיסמה!");
        return false;
    }

    if (password.value.length < 6) {
        showError("uPass", "הסיסמה חייבת להכיל לפחות 6 תווים!");
        return false;
    }

    return true;
}

// Confirm password validation
function confirmPasswordOk() {

    var confirmPassword = document.getElementById("confirmPassword");
    var password = document.getElementById("uPass");

    resetError("confirmPassword");

    if (confirmPassword.value.length == 0) {
        showError("confirmPassword", "חסר אימות סיסמה!");
        return false;
    }

    if (confirmPassword.value != password.value) {
        showError("confirmPassword", "הסיסמאות אינן תואמות!");
        return false;
    }

    return true;
}

// Phone validation
function phoneOk() {

    var phone = document.getElementById("uMobile");

    resetError("uMobile");

    if (phone.value.length == 0) {
        showError("uMobile", "חסר טלפון!");
        return false;
    }

    if (!/^[0-9]{7}$/.test(phone.value)) {
        showError("uMobile", "יש להזין בדיוק 7 ספרות!");
        return false;
    }

    return true;
}

// Birth date validation
function dateOk() {

    var day = document.getElementById("day");
    var month = document.getElementById("month");
    var year = document.getElementById("year");

    var error = document.getElementById("date_error");

    error.innerHTML = "";

    day.style.borderColor = "";
    month.style.borderColor = "";
    year.style.borderColor = "";

    if (day.value == "" || month.value == "" || year.value == "") {
        error.innerHTML = "יש לבחור תאריך לידה!";
        return false;
    }

    var date = new Date(year.value, month.value - 1, day.value);

    if (date.getFullYear() != Number(year.value) ||
        date.getMonth() != Number(month.value) - 1 ||
        date.getDate() != Number(day.value) ||
        date >= new Date()) {

        error.innerHTML = "תאריך לידה לא תקין!";
        day.style.borderColor = "Red";
        month.style.borderColor = "Red";
        year.style.borderColor = "Red";

        return false;
    }

    return true;
}

// Gender validation
function genderOk() {

    var male = document.getElementById("male");
    var female = document.getElementById("female");

    var error = document.getElementById("gender_error");

    error.innerHTML = "";

    if (!male.checked && !female.checked) {
        error.innerHTML = "יש לבחור מגדר!";
        return false;
    }

    return true;
}

// Terms validation
function termsOk() {

    var terms = document.getElementById("termsID");
    var error = document.getElementById("terms_error");

    error.innerHTML = "";

    if (!terms.checked) {
        error.innerHTML = "יש לאשר את תנאי השימוש!";
        return false;
    }

    return true;
}
