"use strict";
const btns = document.getElementsByTagName("button");
const mainCal = document.querySelector("#main-cal");
const babyCal = document.querySelector("#baby-cal");
let mainCalText = "";
let OpBlocking = true;
let babyCalArray = ["", "", ""];
let resultActive = false; // * result แล้วไม่อยากให้ ใส่เลขต่อได้
[...btns].forEach((e) => {
    e.addEventListener("mousedown", (e) => {
        console.log("mouse down ⬇️");
        // effect btn down
        e.target.classList.add("down-effect");
        // display con
        if (e.target.innerText === "Result") {
            mainCal.innerHTML = eval(babyCalArray.join(""));
            babyCalArray = ['', '', ''];
            babyCal.innerHTML = '&nbsp;';
            resultActive = true;
            return;
        }
        if (["+", "-", "x", "/"].includes(e.target.innerText) && !OpBlocking) {
            // * op key
            if (!babyCalArray[0]) {
                babyCalArray[0] = mainCal.innerHTML;
                babyCalArray[1] = e.target.innerText;
                mainCal.innerHTML = "0";
                babyCal.innerHTML = babyCalArray.join(" ");
            }
            else {
                const result = eval(babyCalArray.join(""));
                babyCalArray[0] = result;
                babyCalArray[1] = e.target.innerText;
                babyCalArray[2] = '';
                babyCal.innerHTML = babyCalArray.join(" ");
                mainCal.innerHTML = '0';
            }
            OpBlocking = true;
        }
        else if (!["+", "-", "x", "/"].includes(e.target.innerText)) {
            // * normal key
            if (mainCal.innerHTML.length === 11)
                return;
            if ((mainCal.innerHTML.length === 1 && mainCal.innerHTML[0] === "0") || resultActive) {
                mainCal.innerHTML = e.target.innerText;
                if (resultActive)
                    resultActive = false;
            }
            else {
                mainCal.innerHTML += e.target.innerText;
            }
            if (babyCalArray[0]) {
                babyCalArray[2] = mainCal.innerHTML;
                babyCal.innerHTML = babyCalArray.join(" ");
            }
            OpBlocking = false;
        }
    });
    e.addEventListener("mouseup", (e) => {
        e.target.classList.remove("down-effect");
    });
});
//# sourceMappingURL=script.js.map