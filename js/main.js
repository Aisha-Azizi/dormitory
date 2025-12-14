let radio = document.querySelector("[type=radio]")
console.log(radio.value)
let sin = document.querySelector(".signup");
sin.addEventListener("submit", function (event) {
    event.preventDefault();
    const form = event.target;
    const userType = form.elements.userType.value;
    console.log("Selected:", userType)
    setTimeout(() => {
        if (userType === "student") {
            window.location.href = "student.html";
        } else if (userType === "employee") {
            window.location.href = "employee.html";
        }
    }, 1000)
})