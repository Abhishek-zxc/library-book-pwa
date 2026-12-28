const bookTitle = document.getElementById("bookTitle");
const bookAuthor = document.getElementById("bookAuthor");
const bookCategory = document.getElementById("bookCategory");
const addBookBtn = document.getElementById("addBookBtn");
const searchInput = document.getElementById("searchInput");
const bookList = document.getElementById("bookList");
const totalBooks = document.getElementById("totalBooks");

let books = JSON.parse(localStorage.getItem("books")) || [];

function saveBooks() {
    localStorage.setItem("books", JSON.stringify(books));
}

function displayBooks(bookArray = books) {
    bookList.innerHTML = "";

    totalBooks.textContent = books.length;

    if (bookArray.length === 0) {
        bookList.innerHTML = "<p>No books found.</p>";
        return;
    }

    bookArray.forEach(book => {
        const card = document.createElement("div");
        card.className = "book-card";

        const details = document.createElement("div");

        const title = document.createElement("h3");
        title.textContent = book.title;

        const author = document.createElement("p");
        author.textContent = "Author: " + book.author;

        const category = document.createElement("p");
        category.textContent = "Category: " + book.category;

        details.append(title, author, category);

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", () => {
            deleteBook(book.id);
        });

        card.append(details, deleteBtn);
        bookList.appendChild(card);
    });
}

// Add new book
function addBook() {
    const title = bookTitle.value.trim();
    const author = bookAuthor.value.trim();
    const category = bookCategory.value.trim();

    if (!title || !author || !category) {
        alert("Please fill in all fields!");
        return;
    }

    const newBook = {
        id: Date.now(),
        title: title,
        author: author,
        category: category
    };

    books.push(newBook);

    saveBooks();
    displayBooks();

    bookTitle.value = "";
    bookAuthor.value = "";
    bookCategory.value = "";
}


function deleteBook(id) {
    books = books.filter(book => book.id !== id);

    saveBooks();
    displayBooks();
}


searchInput.addEventListener("input", () => {
    const searchText = searchInput.value.toLowerCase();

    const filteredBooks = books.filter(book =>
        book.title.toLowerCase().includes(searchText) ||
        book.author.toLowerCase().includes(searchText)
    );

    displayBooks(filteredBooks);
});

addBookBtn.addEventListener("click", addBook);


displayBooks();



if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./service-worker.js")
            .then(registration => {
                console.log(
                    "Service Worker registered:",
                    registration.scope
                );
            })
            .catch(error => {
                console.error(
                    "Service Worker registration failed:",
                    error
                );
            });
    });
}

