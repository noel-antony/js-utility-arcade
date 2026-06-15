document.getElementById("convert").onclick = function () {
  const conversion = document.getElementById("conversion").value;
  const tempValue = document.getElementById("temp").value;
  const resultOutput = document.getElementById("result");

  const temp = Number(tempValue);

  if (tempValue === "" || isNaN(temp)) {
    resultOutput.value = "Please enter a valid number.";
    return;
  }

  let result;

  if (conversion === "c-to-f") {
    result = (temp * 9) / 5 + 32;
    resultOutput.value = `${temp} °C = ${result.toFixed(2)} °F`;
  } else if (conversion === "f-to-c") {
    result = ((temp - 32) * 5) / 9;
    resultOutput.value = `${temp} °F = ${result.toFixed(2)} °C`;
  } else if (conversion === "c-to-k") {
    result = temp + 273.15;
    resultOutput.value = `${temp} °C = ${result.toFixed(2)} K`;
  } else if (conversion === "k-to-c") {
    result = temp - 273.15;
    resultOutput.value = `${temp} K = ${result.toFixed(2)} °C`;
  } else {
    resultOutput.value = "Invalid conversion type.";
  }
};