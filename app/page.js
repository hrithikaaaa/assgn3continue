import "./page.css";

 export default function Page() {
   const books = [
     { title: "The Great Gatsby", author: "F. Scott Fitzgerald" },
    { title: "1984", author: "George Orwell" },
     { title: "To Kill a Mockingbird", author: "Harper Lee" }
  ];

  return (
     <div className="page">
      <h1>Book List</h1>

     <div className="bookContainer">
      {books.map((book, index) => (
          <BookCard
            key={index}
             title={book.title}
             author={book.author}
           />
         ))}
       </div>
     </div>
   );
 }

 function BookCard({ title, author }) {
   return (
     <div className="bookCard">
       <h3>Title: {title}</h3>
       <p>Author: {author}</p>     </div>
   );
 }