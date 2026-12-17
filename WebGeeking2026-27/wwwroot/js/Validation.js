// קובץ אימות נתונים ואתחול תאריכים לטופס הרשמה (validation.js)

// פונקציית עזר: בדיקה האם שנה היא שנה מעוברת
// מתחלקת ב-4 ללא שארית ואינה מתחלקת ב-100,
// אלא אם כן היא מתחלקת ב-400 ללא שארית.
function isLeapYear(uYear) {
    if ((uYear % 4 === 0 && uYear % 100 !== 0) || (uYear % 400 === 0)) {
        return true; // שנה מעוברת: בפברואר יש עד 29 ימים
    }
    return false; // שנה רגילה: בפברואר יש עד 28 ימים
}

// אתחול תיבות התאריך (קוראים קודם לשנה ולחודש, ואז לימים לפי החודש והשנה)

function pageInitilize() {
    yearInitilize();
    monthInitilize();
    dayInitilize();
}

// מילוי רשימת השנים מהשנה המקסימלית המותרת אחורה
function yearInitilize() {
    var bYear = document.getElementById("year");
    if (!bYear) return;

    bYear.innerHTML = "";
    const minAge = 15;
    const currentYear = new Date().getFullYear();
    const maxYear = currentYear - minAge;
    const minYear = currentYear - 122;

    for (var i = maxYear; i >= minYear; i--) {
        var option = document.createElement("option");
        option.value = i;
        option.text = i;
        bYear.appendChild(option);
    }

    // בחירת שנת ברירת מחדל למשל גיל 20 אם קיימת ברשימה
    var defaultYear = currentYear - 20;
    if (defaultYear >= minYear && defaultYear <= maxYear) {
        bYear.value = defaultYear;
    }
}

// מילוי רשימת החודשים
function monthInitilize() {
    var bMonth = document.getElementById("month");
    if (!bMonth) return;

    var monthNames = [
        "ינואר",
        "פברואר",
        "מרץ",
        "אפריל",
        "מאי",
        "יוני",
        "יולי",
        "אוגוסט",
        "ספטמבר",
        "אוקטובר",
        "נובמבר",
        "דצמבר"
    ];

    bMonth.innerHTML = "";

    for (var i = 0; i < monthNames.length; i++) {
        var option = document.createElement("option");
        option.value = i + 1;
        option.text = monthNames[i];
        bMonth.appendChild(option);
    }

    // ברירת מחדל: ינואר אינדקס 0
    bMonth.selectedIndex = 0;
}

// מילוי רשימת הימים לפי החודש והשנה שנבחרו 
function dayInitilize() {
    var bDay = document.getElementById("day");
    var bMonth = document.getElementById("month");
    var bYear = document.getElementById("year");
    if (!bDay || !bMonth || !bYear) return;

    var oldDay = bDay.value;
    var numOfDays = 31;
    var monthVal = bMonth.value;
    var yearVal = parseInt(bYear.value, 10);

    switch (monthVal) {
        case "4":
        case "6":
        case "9":
        case "11":
            numOfDays = 30;
            break;

        case "2":
            if (!isNaN(yearVal) && isLeapYear(yearVal)) {
                numOfDays = 29;
            } else {
                numOfDays = 28;
            }
            break;
    }

    bDay.innerHTML = "";

    for (var i = 1; i <= numOfDays; i++) {
        var option = document.createElement("option");
        option.value = i;
        option.text = i;
        bDay.appendChild(option);
    }

    // שמירה על היום שנבחר קודם אם הוא עדיין קיים בחודש החדש
    if (oldDay !== "" && parseInt(oldDay, 10) <= numOfDays) {
        bDay.value = oldDay;
    }
}

// בדיקת שם פרטי: שדה חובה לא ריק ולא רווחים בלבד)
function fnameOK() {
    var fname = document.getElementById("fname");
    var err = document.getElementById("fnameError");

    fname.style.borderColor = "";
    err.innerHTML = "";

    if (fname.value.trim() === "") {
        fname.style.borderColor = "red";
        err.innerHTML = "*שדה חובה";
        return false;
    }

    return true;
}

// בדיקת שם משפחה: שדה חובה לא ריק ולא רווחים בלבד
function lnameOK() {
    var lname = document.getElementById("lname");
    var err = document.getElementById("lnameError");

    lname.style.borderColor = "";
    err.innerHTML = "";

    if (lname.value.trim() === "") {
        lname.style.borderColor = "red";
        err.innerHTML = "*שדה חובה";
        return false;
    }

    return true;
}


//  שדה חובה + מבנה תקין של כתובת אימייל

function emailOK() {
    var email = document.getElementById("Email");
    var err = document.getElementById("emailError");

    email.style.borderColor = "";
    err.innerHTML = "";

    var val = email.value.trim();

    if (val === "") {
        email.style.borderColor = "red";
        err.innerHTML = "*שדה חובה";
        return false;
    }

    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(val)) {
        email.style.borderColor = "red";
        err.innerHTML = "*כתובת Email לא תקינה";
        return false;
    }

    return true;
}

// בדיקת סיסמה: חובה, לפחות 6 תווים, אותיות אנגלית וספרות בלבד
function upassOK() {
    var pass = document.getElementById("Password");
    var err = document.getElementById("passwordError");

    pass.style.borderColor = "";
    err.innerHTML = "";

    var val = pass.value;

    if (val === "") {
        pass.style.borderColor = "red";
        err.innerHTML = "*שדה חובה";
        return false;
    }

    if (val.length < 6) {
        pass.style.borderColor = "red";
        err.innerHTML = "*אורך סיסמה לפחות 6 תווים";
        return false;
    }

    var englishAndDigits = /^[A-Za-z0-9]+$/;
    if (!englishAndDigits.test(val)) {
        pass.style.borderColor = "red";
        err.innerHTML = "*הסיסמה מורכבת מאותיות באנגלית וספרות בלבד";
        return false;
    }

    return true;
}


// בדיקת אימות סיסמה: חובה + זהה לסיסמה

function confirmPassOK() {
    var pass = document.getElementById("Password");
    var confirmPass = document.getElementById("confirmPassword");
    var err = document.getElementById("confirmPasswordError");

    confirmPass.style.borderColor = "";
    err.innerHTML = "";

    if (confirmPass.value === "") {
        confirmPass.style.borderColor = "red";
        err.innerHTML = "*שדה חובה";
        return false;
    }

    if (confirmPass.value !== pass.value) {
        confirmPass.style.borderColor = "red";
        err.innerHTML = "*הסיסמאות אינן תואמות";
        return false;
    }

    return true;
}

// בדיקת טלפון נייד: חובה + בדיוק 7 ספרות ללא קידומת
function mobileOK() {
    var mobile = document.getElementById("uMobile");
    var err = document.getElementById("mobileError");

    mobile.style.borderColor = "";
    err.innerHTML = "";

    var val = mobile.value.trim();

    if (val === "") {
        mobile.style.borderColor = "red";
        err.innerHTML = "*שדה חובה";
        return false;
    }

    var sevenDigits = /^\d{7}$/;
    if (!sevenDigits.test(val)) {
        mobile.style.borderColor = "red";
        err.innerHTML = "*אורך מספר טלפון 7 ספרות (ללא קידומת)";
        return false;
    }

    return true;
}

// בדיקת תאריך לידה: וידוא שיש ערכים תקינים ביום, בחודש ובשנה
function bdateOK() {
    var dayEl = document.getElementById("day");
    var monthEl = document.getElementById("month");
    var yearEl = document.getElementById("year");
    var err = document.getElementById("bDateError");

    dayEl.style.borderColor = "";
    monthEl.style.borderColor = "";
    yearEl.style.borderColor = "";
    err.innerHTML = "";

    if (dayEl.value === "" || monthEl.value === "" || yearEl.value === "") {
        if (dayEl.value === "") dayEl.style.borderColor = "red";
        if (monthEl.value === "") monthEl.style.borderColor = "red";
        if (yearEl.value === "") yearEl.style.borderColor = "red";
        err.innerHTML = "*יש לבחור יום, חודש ושנה";
        return false;
    }

    var day = parseInt(dayEl.value, 10);
    var month = parseInt(monthEl.value, 10);
    var year = parseInt(yearEl.value, 10);
    var maxDays = 31;

    if (month === 4 || month === 6 || month === 9 || month === 11) {
        maxDays = 30;
    } else if (month === 2) {
        maxDays = isLeapYear(year) ? 29 : 28;
    }

    if (day > maxDays) {
        dayEl.style.borderColor = "red";
        err.innerHTML = "*בחודש זה יש עד " + maxDays + " ימים";
        return false;
    }

    return true;
}

// בדיקת מגדר: מקיף באדום  (genderBox) כשאין בחירה
function genderOK() {
    var male = document.getElementById("male");
    var female = document.getElementById("female");
    var genderBox = document.getElementById("genderBox");
    var err = document.getElementById("genderError");

    err.innerHTML = "";
    if (genderBox) {
        genderBox.style.border = "1px solid black";
    }

    if (!male.checked && !female.checked) {
        if (genderBox) {
            genderBox.style.border = "2px solid red";
        }
        err.innerHTML = "*יש לבחור מגדר";
        return false;
    }

    return true;
}

// בדיקת תקנון: חובה לסמן
function termsOK() {
    var terms = document.getElementById("terms");
    var err = document.getElementById("termsError");

    err.innerHTML = "";

    if (!terms.checked) {
        err.innerHTML = "*יש לאשר את תנאי השימוש";
        return false;
    }

    return true;
}

// פונקציה ראשית validate()
function validate() {
    var isFnameValid = fnameOK();
    var isLnameValid = lnameOK();
    var isEmailValid = emailOK();
    var isPassValid = upassOK();
    var isConfirmPassValid = confirmPassOK();
    var isMobileValid = mobileOK();
    var isBdateValid = bdateOK();
    var isGenderValid = genderOK();
    var isTermsValid = termsOK();

    return (
        isFnameValid &&
        isLnameValid &&
        isEmailValid &&
        isPassValid &&
        isConfirmPassValid &&
        isMobileValid &&
        isBdateValid &&
        isGenderValid &&
        isTermsValid
    );
}