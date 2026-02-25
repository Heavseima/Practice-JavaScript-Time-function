const time = document.getElementById("time");
const start = document.getElementById("start");
const stopp = document.getElementById("stopp");
const reset = document.getElementById("reset");

let display = null;

start.addEventListener("click", () => {
  if (display == null) {
    display = setInterval(() => {
      let date = new Date();
      time.textContent = `${date.getHours()}:${date.getMinutes()}:${date.getSeconds()}`;
    }, 1000);
  }
  console.log("start " + display);
});

reset.addEventListener("click", () => {
  time.textContent = "00:00:00";
  clearInterval(display);
  console.log("reset " + display);
  display = null;
});

stopp.addEventListener("click", () => {
  clearInterval(display);
  console.log("stop " + display);
  display = null;
});

// ========================= Input Validation ===========================

const re = /^(1[89]|[2-4][0-9]|50)$/;

const submit = document.getElementById("submit")
const age = document.getElementById("age")
const red = document.getElementById("red")

submit.addEventListener("click", (e) => {
  e.preventDefault()
  console.log(typeof(age.value))
  if (re.test(age.value)) {
    age.classList.remove("border-red-500")
    red.classList.add("hidden")
  } else {
    red.classList.remove("hidden")
    age.classList.add("border-red-500")
  }
})

