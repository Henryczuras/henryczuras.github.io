import * as pdfjsLib from "../build/pdf.mjs";

// Based on a tutorial https://mozilla.github.io/pdf.js/examples/


// If undefined use mock
const path_to_pdf = document.getElementById("pdf-canvas").getAttribute("data-bibfile") || "../assets/mock.pdf";

// Set worker source
pdfjsLib.GlobalWorkerOptions.workerSrc = "../build/pdf.worker.mjs";

var pdfDoc = null,
  pageNum = 1,
  pageRendering = false,
  pageNumPending = null,
  scale = 1,
  canvas = document.getElementById("pdf-canvas"),
  ctx = canvas.getContext("2d");

function renderPage(num) {
  pageRendering = true;
  // Using promise to fetch the page
  pdfDoc.getPage(num).then(function (page) {
    var viewport = page.getViewport({ scale: scale });
    canvas.height = viewport.height;
    canvas.width = viewport.width;

    // Render PDF page into canvas context
    var renderContext = {
      canvasContext: ctx,
      viewport: viewport,
    };
    var renderTask = page.render(renderContext);

    // Wait for rendering to finish
    renderTask.promise.then(function () {
      pageRendering = false;
      if (pageNumPending !== null) {
        // New page rendering is pending
        renderPage(pageNumPending);
        pageNumPending = null;
      }
    });
  });

  // Update page counters
  document.getElementById("page-num").textContent = num;
}

/**
 * If another page rendering in progress, waits until the rendering is
 * finised. Otherwise, executes rendering immediately.
 */
function queueRenderPage(num) {
  if (pageRendering) {
    pageNumPending = num;
  } else {
    renderPage(num);
  }
}

/**
 * Asynchronously downloads PDF.
 */
function loadPdf(path) {
  pdfjsLib.getDocument(path).promise.then(function (pdfDoc_) {
    pdfDoc = pdfDoc_;
    document.getElementById("page-count").textContent = pdfDoc.numPages;
    // Select the parent container
    const buttonContainer = document.getElementById("button-container");
  
    // Create buttons dynamically
    for (let i = 0; i < pdfDoc.numPages; i++) {
      const btn = document.createElement("button");
      btn.textContent = `${i + 1}`;
  
      // Attach click handler with index
      btn.addEventListener("click", () => queueRenderPage(i + 1));
  
      // Append to container
      buttonContainer.appendChild(btn);
    }
  
    // Initial/first page rendering
    renderPage(pageNum);
  }).catch(err => {
    // Fallback
    console.log("Failed to load PDF:", err.message);
    if (path !== "../assets/mock.pdf") {
      console.log("Falling back to mock.pdf...");
      loadPdf("../assets/mock.pdf");
    }
  })
}

loadPdf(path_to_pdf)

