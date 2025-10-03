import React from 'react'

export default function BookCard({ book }) {
  return (
    <div className="book-card">
      <img className="book-cover" src={book.cover} alt={book.title} />
      <h3 style={{margin:'8px 0 4px', fontSize: 16}}>{book.title}</h3>
      <p style={{margin:0}}>by {book.author}</p>
      <p style={{margin:'4px 0'}}>Rp {Number(book.price).toLocaleString('id-ID')}</p>
      <small className="small">Stock: {book.stock} | {book.year}</small>
    </div>
  )
}
