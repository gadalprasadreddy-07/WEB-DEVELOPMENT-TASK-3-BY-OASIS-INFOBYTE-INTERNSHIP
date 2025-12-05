document.getElementById("convertBtn").addEventListener("click", () => {
  const inputValue = document.getElementById("tempInput").value.trim();
  const inputScale = document.getElementById("inputScale").value;
  const outputScale = document.getElementById("outputScale").value;
  const resultEl = document.getElementById("result");

  if (inputValue === "" || isNaN(inputValue)) {
    resultEl.textContent = "Please enter a valid number.";
    return;
  }

  if (inputScale === outputScale) {
    resultEl.textContent = "Please select different scales to convert.";
    return;
  }

  const temp = parseFloat(inputValue);

  // Conversion formulas
  const cToF = c => (c * 9/5) + 32;
  const fToC = f => (f - 32) * 5/9;
  const cToK = c => c + 273.15;
  const kToC = k => k - 273.15;
  const fToK = f => cToK(fToC(f));
  const kToF = k => cToF(kToC(k));

  let convertedTemp;

  // Convert input to output scale
  if (inputScale === "celsius") {
    if (outputScale === "fahrenheit") convertedTemp = cToF(temp);
    else if (outputScale === "kelvin") convertedTemp = cToK(temp);
  } else if (inputScale === "fahrenheit") {
    if (outputScale === "celsius") convertedTemp = fToC(temp);
    else if (outputScale === "kelvin") convertedTemp = fToK(temp);
  } else if (inputScale === "kelvin") {
    if (outputScale === "celsius") convertedTemp = kToC(temp);
    else if (outputScale === "fahrenheit") convertedTemp = kToF(temp);
  }

  resultEl.textContent = `Converted temperature: ${convertedTemp.toFixed(2)} °${outputScale.charAt(0).toUpperCase()}`;
});