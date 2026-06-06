function calculateAge(){

    let dob = document.getElementById("dob").value;

    let birthdate = new Date(dob);

    let today = new Date();

    let age = today.getFullYear() - birthdate.getFullYear();

    document.getElementById("result").innerHTML = age;
}