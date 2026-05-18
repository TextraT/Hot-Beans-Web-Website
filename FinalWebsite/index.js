// POLICY VALIDATION NOT WORKING
function validateEntry(){
    var x = document.forms["validation"]["policy"].value;
    if(x == null || x == ""){
        alert("Please agree to our privacy policy.");
        return false
    }
}

// EMAIL VALIDATION WORKS
function validateEntry(){
    var x = document.forms["validation"]["email"].value;
    if(x == null || x == ""){
        alert("Please enter your email.");
        return false
    }
}