function validateEntry(){
    var x = document.forms["validation"]["name"].value;
    if(x == null || x == ""){
        alert("ERROR: Blank Field. Please type in your name");
        return false
    }
}
function validateEntry(){
    var x = document.forms["validation"]["email"].value;
    if(x == null || x == ""){
        alert("ERROR: Blank Field. Please type in your email");
        return false
    }
}
function validateEntry(){
    var x = document.forms["validation"]["msg"].value;
    if(x == null || x == ""){
        alert("ERROR: Blank Field. Please type in your reason for applying.");
        return false
    }
}