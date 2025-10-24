
  const aznInput = document.getElementById("firstCurrency");
  const usdInput = document.getElementById("secondCurrency");

  const rate = 0.59;

  aznInput.addEventListener("input", () => {
    usdInput.value = (aznInput.value * rate).toFixed(2);
  });


  usdInput.addEventListener("input", () => {
    aznInput.value = (usdInput.value / rate).toFixed(2);
  });
