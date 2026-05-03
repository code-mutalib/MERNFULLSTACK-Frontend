import React from 'react'
import './styles/C3.css'

let expenses = [ //array of objects
  { date: { day: "12", month: "June", year: "2021" }, title: "School Fee", price: "$250" },
  { date: { day: "22", month: "March", year: "2021" }, title: "Books", price: "$230" },
  { date: { day: "02", month: "May", year: "2021" }, title: "House Rent", price: "$700" },
  { date: { day: "05", month: "June", year: "2021" }, title: "Food", price: "$540" },
];

const C3 = () => {
  return (
     <>
     <div className="app">
      <div className="expense-list">
        {expenses.map((item, index) => (
          <div className="expense-item" key={index}>
            <div className="date-box">
              <span className="month">{item.date.month}</span>
              <span className="year">{item.date.year}</span>
              <span className="day">{item.date.day}</span>
            </div>
            <div className="title">{item.title}</div>
            <div className="price">{item.price}</div>
          </div>
        ))}
      </div>
    </div>
     </>
  )
}

export default C3