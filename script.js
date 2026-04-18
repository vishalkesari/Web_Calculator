function myAppend(x) {
    let val = document.getElementById("answerarea").value;
    if (val == "0" && (/[0-9.]/.test(x))) {
        document.getElementById("answerarea").value = x;
    } else {
        document.getElementById("answerarea").value = val + x;
    }
}
function clearAnswer() {
    document.getElementById("answerarea").value = "0";
}
function calculate() {
    try {
        let x = document.getElementById("answerarea").value;
        let result = eval(x);
        document.getElementById("answerarea").value = result;
    }
    catch {
        document.getElementById("answerarea").value = "Error";
    }
}
