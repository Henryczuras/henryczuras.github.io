let refreshInterval; // store interval ID

async function fetchCatData() {
  try {
    // Fetch cat image
    const imageRes = await fetch("https://api.thecatapi.com/v1/images/search");
    const imageData = await imageRes.json();
    const catImageUrl = imageData[0].url;

    // Fetch cat fact
    const factRes = await fetch("https://catfact.ninja/fact");
    const factData = await factRes.json();
    const catFact = factData.fact;

    // Update DOM
    document.getElementById("catImage").src = catImageUrl;
    document.getElementById("catFact").textContent = catFact;
  } catch (error) {
    console.error("Error fetching cat data:", error);
  }
}

// Function to start/reset interval
function startInterval() {
  // Clear any existing interval
  if (refreshInterval) {
    clearInterval(refreshInterval);
  }
  // Start a new one
  refreshInterval = setInterval(fetchCatData, 20000);
}

// Initial call + start interval
fetchCatData();
startInterval();

// Manual refresh button
document.getElementById("cat-refresh").addEventListener("click", () => {
  fetchCatData();
  startInterval(); // reset the 20s timer
});
