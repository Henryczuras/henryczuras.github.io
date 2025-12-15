async function loadBibliography() {
  const contentDiv = document.getElementById("content");

  try {
    // Fetch bibliography file
    const response = await fetch("../assets/bibliography.txt");
    if (!response.ok) throw new Error("Failed to load bibliography file");

    const text = await response.text();

    // Split into lines
    const entries = text.split("\n").filter((line) => line.trim() !== "");

    // Create a list
    const list = document.createElement("ul");
    list.classList.add("bibliography-list");

    entries.forEach((entry) => {
      const li = document.createElement("li");

      // Detect URLs and convert to links
      const urlRegex = /(https?:\/\/[^\s]+)/g;
      const parts = entry.split(urlRegex);

      parts.forEach((part) => {
        if (urlRegex.test(part)) {
          const a = document.createElement("a");
          a.href = part;
          a.textContent = part;
          a.target = "_blank";
          li.appendChild(a);
        } else {
          li.appendChild(document.createTextNode(part));
        }
      });

      list.appendChild(li);
    });

    contentDiv.appendChild(list);
  } catch (err) {
    contentDiv.textContent = "Error loading bibliography: " + err.message;
  }
}

// Run on page load
document.addEventListener("DOMContentLoaded", loadBibliography);
