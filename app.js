const controls = [...document.querySelectorAll("input")];
const results = document.querySelector("dl");
const preview = document.querySelector("#preview");
function update() {
  document.querySelector('[role="status"]').textContent = "";
  if (controls.some((input) => !input.validity.valid)) {
    preview.replaceChildren();
    results.innerHTML =
      "<dt>Check inputs</dt><dd>Use the ranges beside the fields.</dd>";
    return;
  }
  const [bill, tax, tip, people] = controls.map((input) =>
    input.type === "color" ? input.value : input.valueAsNumber,
  );
  const cents = Math.round(bill * 100);
  const charge = (rate) => Math.round((cents * Math.round(rate * 100)) / 10000);
  const total = cents + charge(tax) + charge(tip);
  const share = Math.floor(total / people);
  const extra = total % people;
  const money = (value) => "$" + (value / 100).toFixed(2);
  results.replaceChildren();
  function row(label, value) {
    const term = document.createElement("dt");
    const definition = document.createElement("dd");
    term.textContent = label;
    definition.textContent = value;
    results.append(term, definition);
  }
  row("Total", money(total));
  row("Tax charge", money(charge(tax)));
  row("Tip amount", money(charge(tip)));
  row("Base share", money(share));
  row("Guests paying base", people - extra);
  row("Extra cent group", extra ? extra + " × " + money(share + 1) : "None");

  preview.textContent =
    people + " seats • " + money(cents) + " before tax and tip";
}
for (const input of controls) input.addEventListener("input", update);
function apply(values) {
  controls.forEach((input, index) => (input.value = values[index]));
  update();
}
document.querySelector(".buttons").addEventListener("click", (event) => {
  const values = event.target.dataset.values;
  if (values) apply(values.split(","));
});
document.querySelector("#reset").onclick = () =>
  apply(controls.map((input) => input.defaultValue));
document.querySelector("#copy").onclick = async () => {
  const status = document.querySelector('[role="status"]');
  try {
    await navigator.clipboard.writeText(results.innerText);
    status.textContent = " Copied";
  } catch {
    status.textContent = " Select the results and copy manually.";
  }
};

update();
