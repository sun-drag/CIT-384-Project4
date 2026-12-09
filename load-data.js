const loadButton = document.querySelector("#load-data");
const output = document.querySelector("#data-output");

loadButton.addEventListener("click", async () => {
  loadButton.disabled = true;
  output.textContent = "Loading the tip…";

  try {
    // Request the tip without reloading the page.
    const response = await fetch("data.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const data = await response.json();
    output.textContent = data.message;
  } catch {
    output.textContent = "Sorry, the data could not be loaded.";
  } finally {
    loadButton.disabled = false;
  }
});
