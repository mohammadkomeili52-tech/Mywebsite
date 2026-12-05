console.log("سایت من اجرا شد!");

let name = "طراح سایت";

const age = 13;

if (age >= 13) {
    console.log("در حال یادگیری طراحی سایت هستم");
} else {
    console.log("به زودی طراحی سایت را یاد می‌گیرم");
}

function showMessage() {
    alert("به سایت من خوش آمدید!");
}
function changeTitle() {
    document.getElementById("title").textContent =
        "عنوان با موفقیت تغییر کرد!";
}
let count = 0;

function increase() {
    count++;
    document.getElementById("number").textContent = count;
}

function decrease() {
    count--;
    document.getElementById("number").textContent = count;
}