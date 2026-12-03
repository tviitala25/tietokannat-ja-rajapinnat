const bookArray = [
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
];

console.log("2. typeof bookArray:", typeof bookArray);

console.log("3. Koko bookArray:", bookArray);

console.log("4. Ensimmäinen rivi:", bookArray[0]);

console.log("5. Ensimmäisen kirjan nimi:", bookArray[0].name);

console.log("6. Rivien määrä:", bookArray.length);

console.log("7. Kaikkien kirjojen nimet:");
for (let i = 0; i < bookArray.length; i++) {
  console.log(bookArray[i].name);
}