let books = [];

const searchInput = document.getElementById("searchInput");
const searchType = document.getElementById("searchType");
const searchButton = document.getElementById("searchButton");
const bookResults = document.getElementById("bookResults");
const pdfResults = document.getElementById("pdfResults");
const resultCount = document.getElementById("resultCount");

// Load book records
async function loadBooks() {
  try {
    const response = await fetch("books.json");

    if (!response.ok) {
      throw new Error("Book database could not be loaded.");
    }

    books = await response.json();

    showBooks(books);
    showPDFBooks(books);

  } catch (error) {
    bookResults.textContent =
      "Books could not be loaded. Please check books.json.";
    pdfResults.textContent = "PDF records unavailable.";
    console.error(error);
  }
}

// Search books
function searchBooks() {
  const query = searchInput.value.trim().toLowerCase();
  const field = searchType.value;

  const results = books.filter(book => {
    const fields = ["title", "author", "ddc", "accession"];

    if (!query) return true;

    if (field === "all") {
      return fields.some(key =>
        String(book[key] || "").toLowerCase().includes(query)
      );
    }

    return String(book[field] || "")
      .toLowerCase()
      .includes(query);
  });

  showBooks(results);

  resultCount.textContent =
    results.length + " book(s) found.";
}

// Display book results safely
function showBooks(list) {
  bookResults.replaceChildren();

  if (list.length === 0) {
    bookResults.textContent = "No books found.";
    return;
  }

  list.forEach(book => {
    const card = document.createElement("article");
    card.className = "book-card";

    const title = document.createElement("h3");
    title.textContent = book.title || "Untitled";

    const author = document.createElement("p");
    author.textContent = "Author: " + (book.author || "-");

    const ddc = document.createElement("p");
    ddc.textContent = "DDC: " + (book.ddc || "-");

    const accession = document.createElement("p");
    accession.textContent =
      "Accession: " + (book.accession || "-");

    card.append(title, author, ddc, accession);

    if (book.pdf) {
      const link = document.createElement("a");
      link.textContent = "Read PDF";
      link.href = book.pdf;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      card.appendChild(link);
    }

    bookResults.appendChild(card);
  });
}

// Show PDF book records
function showPDFBooks(list) {
  pdfResults.replaceChildren();

  const available = list.filter(book => book.pdf);

  if (available.length === 0) {
    pdfResults.textContent = "No PDF books available.";
    return;
  }

  available.forEach(book => {
    const card = document.createElement("article");
    card.className = "book-card";

    const title = document.createElement("h3");
    title.textContent = book.title;

    const link = document.createElement("a");
    link.textContent = "Open PDF";
    link.href = book.pdf;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    card.append(title, link);
    pdfResults.appendChild(card);
  });
}

searchButton.addEventListener("click", searchBooks);

searchInput.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    searchBooks();
  }
});

loadBooks();