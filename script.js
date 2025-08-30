const kostentraeger = [
  336, 337, 338, 339, 340, 341, 342, 343, 344
];

const tarif = [
  100, 110, 120, 130, 140, 150, 160, 170, 180
];

const combinations = {
  "E1|F1": 0,
  "E1|F2": 1,
  "E1|F3": 2,
  "E2|F1": 3,
  "E2|F2": 4,
  "E2|F3": 5,
  "E3|F1": 6,
  "E3|F2": 7,
  "E3|F3": 8
};

let selectedE = null;
let selectedF = null;

document.querySelectorAll(".choice").forEach(btn => {
  btn.addEventListener("click", () => {
    const type = btn.dataset.type;
    const value = btn.dataset.value;

    if (type === "E") {
      selectedE = value;
      document.querySelectorAll('[data-type="E"]').forEach(b => b.classList.remove("active"));
    } else {
      selectedF = value;
      document.querySelectorAll('[data-type="F"]').forEach(b => b.classList.remove("active"));
    }

    btn.classList.add("active");

    if (selectedE && selectedF) {
      const key = `${selectedE}|${selectedF}`;
      const index = combinations[key];

      const output = document.getElementById("output");
      if (index !== undefined) {
        output.innerHTML = `Kennzeichnnummer: <span>${kostentraeger[index]}</span><br>Fakt: <span>${tarif[index]}</span>`;
      } else {
        output.innerHTML = "Комбінація не знайдена";
      }
    }
  });
});
