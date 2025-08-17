const myLibrary = [];
const docBody = document.querySelector("body");
const container = document.getElementById("container");
const card = document.getElementById("card");
const newBookForm = document.getElementById("new-book-entry");
const titleInput = document.getElementById("title");
const authorInput = document.getElementById("author");
const pagesInput = document.getElementById("pages");
const readInput = document.getElementById("read");
const ratingInput = document.getElementById("rating");

const submitButton = document.querySelector("button");
const dialog = document.querySelector("dialog");
const showButton = document.getElementById("add-new");
const cancelButton = document.getElementById("cancel");

showButton.addEventListener("click", () => dialog.showModal());

cancelButton.addEventListener("click", (e) => {
  dialog.close();
  e.preventDefault();
});









//start Class
class Book {
constructor(title, author, pages, read, rating, id) {

  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
  this.rating = rating;
  this.id = crypto.randomUUID();
  Book.addNewBookToLibrary(this)
 };

static library = []

 get info() {
    return `${this.title} by ${this.author}, ${this.pages} pages. Read=${this.read}.`;
  };

  readStatus() {
   
    const parents = document.querySelectorAll(".book-card")

   
  const toggleParent = document.querySelector(`.book-card[data-id='${this.id}']`)
   const toggle = toggleParent.querySelector("input[type='checkbox']");

   let checkBoxStatus = toggle.checked;
   console.log(checkBoxStatus)
   if(checkBoxStatus == true){
    this.read = "Yes"
    
  } else {
    this.read = "No";
  }

  
  }


 static addNewBookToLibrary(book){
  Book.library.push(book)
  console.log(Book.library)
  displayObjects();
  }

deleteBookFromLibrary(){
  let n = Book.library.findIndex((book) => book.id != this.id ? false:true)
  const deleted = Book.library.splice(n, 1)
}

    
      
 
}



function displayObjects() {
  container.innerHTML = "";
  let n=0

  Book.library.forEach((book) => {
   n++
    console.log(`Book ${n}: ${book}`)
    const newCard = document.createElement("div");
    newCard.className = "book-card";
    newCard.setAttribute("data-id", `${book.id}`);
    const newCardTitle = document.createElement("h3");

    const newCardAuthor = document.createElement("div");

    const newCardPages = document.createElement("div");

    const newCardRead = document.createElement("div");
    const newCardRating = document.createElement("div");
    const deleteButton = document.createElement("button");

    deleteButton.className = "delete-button";

    if (!document.querySelector(".book-card")) {
      container.appendChild(newCard);
    } else {
      container.insertAdjacentElement("afterbegin", newCard);
    }

    newCard.appendChild(newCardTitle);
    newCard.appendChild(newCardAuthor);
    newCard.appendChild(newCardPages);
    newCard.appendChild(newCardRead);
    newCard.appendChild(newCardRating);
    newCard.appendChild(deleteButton);

    newCardTitle.textContent = `${book.title}`;

    newCardAuthor.innerHTML = `<div> <span class="category">Author: </span>${book.author}</div>`;
    newCardPages.innerHTML = `<div> <span class="category">Pages: </span>${book.pages}</div>`;
    newCardRead.innerHTML = `<div> <span class="category">Read? </span>${book.read} <span class="toggle"><label class="switch"><input type="checkbox"><span class="slider round"></span></label></span></div>`;

    deleteButton.innerHTML = "Delete this book";

    if (book.read === "Yes") {
      newCardRead.innerHTML = `<div> <span class="category">Read? </span>${book.read} <span class="toggle"><label class="switch"><input type="checkbox" class="toggle-read" checked/ ><span class="slider round"></span></label></span></div>`;
      newCardRating.innerHTML = `<div> <span class="category">Rating: </span>${book.rating}/5</div>`;
    } else {
      newCardRead.innerHTML = `<div> <span class="category">Read? </span>${book.read} <span class="toggle"><label class="switch"><input type="checkbox" class="toggle-read"><span class="slider round"></span></label></span></div>`;
      newCardRating.innerHTML = `<div> <span class="category">Rating: </span>Unrated</div>`;
    }


   
    const toggle = newCardRead.querySelector(".toggle-read")
    
    // console.log(toggle)
    // console.log(newCardRead.querySelector(".toggle-read"))
   
    toggle.addEventListener("change", () => {

      const cardId = newCard.getAttribute("data-id")
      console.log(cardId)
     const bookToToggle = myLibrary.find(readBook => {
      console.log(readBook.id)
      return readBook.id === cardId
      
     })
     console.log(bookToToggle);
     bookToToggle.readStatus();
    })

    getDeleteButton();
    clearDialogFields();
   
  });
}





function getDeleteButton() {
  let deleteButtonArray = document.querySelectorAll(".delete-button");

  deleteButtonArray.forEach((i) => {
    i.addEventListener("click", () => {
      console.log("BEGIN");

      let deleteId = i.parentElement.getAttribute("data-id");
      console.log(i.parentElement);

      const indexForDeletion = Book.library.findIndex((book) => {

     
        return book.id === deleteId;
       
      });

      let confirmText = "Are you sure you want to delete?";

      console.log(deleteId);
      if (indexForDeletion === -1) {
        console.log("not found");
      } else if (confirm(confirmText) == true) {
        i.parentElement.remove();
        console.log(`index to delete is: ${indexForDeletion}`);
        let deletedItems = [];
        console.table(Book.library);
        // book[indexForDeletion].deleteBookFromLibrary()
        deletedItems.push(Book.library.splice(indexForDeletion, 1));
        console.table(`deletedItems: ${deletedItems}`);
        console.table(`After deletion, array is: ${Book.library}`);
        return deletedItems;
      } else {
        console.log("cancelled");
      }
    })
    
    
    
  });
}



//Form validation
titleInput.addEventListener("input", (event)=>{
  if(titleInput.validity.tooShort) {
    titleInput.setCustomValidity("Book titles need at least one character...")
  } else {
    titleInput.setCustomValidity("");
  }
})

authorInput.addEventListener("input", (event)=>{
  if(authorInput.validity.tooShort) {
    authorInput.setCustomValidity("Authors usually spell their names with letters")
  } else {
    authorInput.setCustomValidity("");
  }
})

pagesInput.addEventListener("input", (event)=>{
  if(pagesInput.validity.rangeUnderflow) {
    pagesInput.setCustomValidity("Surely the book has at least one page?")
  } else {
    pagesInput.setCustomValidity("");
  }
})



























const form = document.getElementById("book-form");


form.addEventListener("submit", (e) => {
  e.preventDefault();

  const readValue = () => (readInput.value === "yes" ? "Yes" : "No");

const book = new Book(
    titleInput.value,
    authorInput.value,
    pagesInput.value,

    readValue(),
    ratingInput.value
  );
  dialog.close();
 clearDialogFields();
});

function clearDialogFields() {
  titleInput.value = "";
  authorInput.value = "";
  pagesInput.value = "";
}



