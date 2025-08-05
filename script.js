
run()
{
    let username = document.getElementById("username").value
    let email = document.getElementById("email").value
    let number = document.getElementById("number").value
    let msg = document.getElementById("msg").value

    if (username === "" || email === "" || number === "" || msg === "") {
        alert("please fill out the blanks first")
    }
    else {
        let feedbackData = {
            username: username,
            email: email,
            number: number,
            msg: msg
        }

console.log(feedbackData);

document.getElementById(username).value = ""
document.getElementById(email).value = ""
document.getElementById(number).value = ""
document.getElementById(msg).value = ""

alert("Your Form Has Been Submitted! Thank u")
    
}
}