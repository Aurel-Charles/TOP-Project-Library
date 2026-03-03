console.log("hello Odin");



class Library {
    #collection = []
    constructor() {
        this.#collection
    }

    get viewCollection(){
        console.log(this.#collection);
        
        return this.#collection
    }
    addBook(book){
        this.#collection.push(book)
        console.log(`${book.title} est ajouté a la library` );
    }

    render() {
        const cardContainer = document.querySelector('.card-container');
        cardContainer.replaceChildren();
    
        this.#collection.forEach(book => {
            const bookDiv = document.createElement("div");
            bookDiv.classList.add('book-card');
    
            const title = document.createElement('h3');
            title.textContent = book.title;
            bookDiv.appendChild(title);

            const bookAuthor = document.createElement('p')
            bookAuthor.textContent = book.author
            bookAuthor.setAttribute('class', 'book-author')
            bookDiv.appendChild(bookAuthor)
        
            const bookDate = document.createElement('p')
            bookDate.textContent = book.date
            bookDate.setAttribute('class', 'book-published-date')
            bookDiv.appendChild(bookDate)

            const btnDiv = document.createElement('div')
            btnDiv.setAttribute('class', 'btn-div')
            bookDiv.appendChild(btnDiv)



            const readToogle = document.createElement('button');


            readToogle.textContent = book.read ? 'Read' : 'To read';
            readToogle.setAttribute('class', 'btn-to-read');


            if (book.read) {
                readToogle.classList.add('read');
            }
            readToogle.addEventListener('click', ()=>{
                this.readToogle(book)
            })

            btnDiv.appendChild(readToogle)

            const btnRemoveBook = document.createElement('button')
            btnRemoveBook.textContent = 'Remove?'
            btnRemoveBook.setAttribute('class', 'btn-delete-book')
            btnRemoveBook.setAttribute('data-remove', book.viewId)
            btnDiv.appendChild(btnRemoveBook)
            
            btnRemoveBook.addEventListener('click', () => {
                this.removeBook(book.viewId); 
            });
            cardContainer.appendChild(bookDiv);
        });
    
    }
    removeBook(id) {
        this.#collection = this.#collection.filter(book => book.viewId !== id);
        this.render(); 
    }

    readToogle(book){
        book.toggleRead()
        this.render()
    }

    sortBook(){
        const sortBy = document.querySelector('select')
        sortBy.addEventListener('change', (e)=> {
            const value = e.target.value;
            switch (value) {
                case 'date-oldest':
                        console.log('sort by published date from oldest to newest:' + value);
                        this.#collection.sort( (a, b) => a.date - b.date )
                        this.render()
                    break;
                case 'date-newest':
                        console.log('sort by published date from newest to oldest:' + value);
                        this.#collection.sort( (a, b) => b.date - a.date )
                        this.render()
                    break;
                case 'author-up':
                        console.log('sort by author from "A" to "Z":' + value);
                        this.#collection.sort( (a, b) => a.author.localeCompare(b.author) )
                        this.render()
                    break;
                case 'author-down':
                        console.log('sort by author from "A" to "Z":' + value);
                        this.#collection.sort( (a, b) => b.author.localeCompare(a.author) )
                        this.render()
                    break;
                default:
                    break;
            }
        })
    }

    init() {
        const btnAddBook = document.querySelector('#add-book');
        const btnCancel = document.querySelector('.cancel-btn')
        const dialog = document.querySelector('dialog');
        const form = document.querySelector('form');
    
        btnAddBook.addEventListener('click', () => dialog.showModal());
    
        const btnValidateBook = document.querySelector('.validate-book')
        btnValidateBook.addEventListener('click', (e) => {
            e.preventDefault();
            
            const newTitle = document.querySelector('input[name=new-book-title]')
            const newAuthor = document.querySelector('input[name=new-book-author]')
            const newDate = document.querySelector('input[name=new-book-date]')
            const readState = document.querySelector('input[name=read-state]')
            console.log(readState.checked);
            
            let isValid = true

            ;[newTitle, newAuthor, newDate].forEach(element => {
                element.setAttribute("class", "")
            });
            if (!newTitle.value) {
                newTitle.classList.add("invalid")
                isValid = false
            }
            if (!newAuthor.value) {
                newAuthor.classList.add("invalid")
                isValid = false
            }
            if (!newDate.value) {
                newDate.classList.add("invalid")
                isValid = false
            }
            if (!isValid) {
                return
            }

            const newBook = new Book(newTitle.value, newAuthor.value, newDate.value)
            this.addBook(newBook)
            
            if (readState.checked === true) {
                this.#collection.at(-1).toggleRead()

            }
            this.render()
            
            form.reset()
            dialog.close()
        })
        
        btnCancel.addEventListener('click', (e)=>{
            e.preventDefault()
            form.reset()
            dialog.close()
        })

        this.sortBook()
}}
    

class Media {
    constructor() {
        this.read = false 
    }
    toggleRead(){
        this.read = !this.read
    } 
}


class Book extends Media{
    #id = crypto.randomUUID()

    constructor(title, author, date) {
        super()
        this.title =title
        this.author = author
        this.date = date
    }

    get viewId(){
       return this.#id;
    }
}


function main() {
    const myLibrary = new Library
    
    const Gargantua = new Book("Gargantua", "Rabelais", 1534)
    const DonJuan = new Book("Don Juan ", "Moliere", 1665)
    const LaPeauDeChagrin = new Book("La Peau de chagrin", "Balzac", 1831)
    
    myLibrary.init()
    myLibrary.addBook(Gargantua)
    myLibrary.addBook(DonJuan)
    myLibrary.addBook(LaPeauDeChagrin)
    myLibrary.render()
}

main()