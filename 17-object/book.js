const book = {
  bookArray: [
  {
    id_book: 1,
    name: "Corto Maltese Siperiassa",
    author: "Hugo Pratt",
    isbn: "123-456-00-1111-1"
  },
  {
    id_book: 2,
    name: "Martti Turusen japanilainen elämä",
    author: "Marutei Tsurunen",
    isbn: "456-123-00-2222-2"
  },
  {
    id_book: 3,
    name: "Neurovelho",
    author: "William Gibson",
    isbn: "987-654-00-3333-3"
  }
],

getAllBooks: function () {
  console.log(this.bookArray);
},

getOneBook: function (x) {
  console.log(this.bookArray[x]);
},

addBook: function (id_book, name, author, isbn) {
  this.bookArray.push({
    id_book: id_book,
    name: name,
    author: author,
    isbn: isbn,
  });
}
};

console.log("--- All books ---");
book.getAllBooks();

console.log("\n--- One book ---");
book.getOneBook(1);

console.log("\n--- Add new book ---");
book.addBook(4, "Aivopesu", "Michaël Wächter", "654-987-00-4444-4");
book.getAllBooks();