import React from "react";
import "./Tours.css";

import Navbar from "../Components/Navbar/Navbar";

const Tours = () => {

  const tours = [
    {
      id: 1,
      title: "Goa Beach Escape",
      days: "4 Days",
      price: "₹24,999",
      image:
        "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1200&auto=format&fit=crop",
    },

    {
      id: 2,
      title: "Kerala Backwaters",
      days: "5 Days",
      price: "₹32,999",
      image:
        "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=1200&auto=format&fit=crop",
    },

    {
      id: 3,
      title: "Manali Adventure",
      days: "6 Days",
      price: "₹28,499",
      image:
        "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1200&auto=format&fit=crop",
    },

    {
      id: 4,
      title: "Jaipur Heritage Tour",
      days: "3 Days",
      price: "₹18,999",
      image:
        "https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=1200&auto=format&fit=crop",
    },

    {
      id: 5,
      title: "Kashmir Paradise",
      days: "7 Days",
      price: "₹39,999",
      image:
        "https://images.unsplash.com/photo-1598091383021-15ddea10925d?q=80&w=1200&auto=format&fit=crop",
    },

    {
      id: 6,
      title: "Ooty Hill Station",
      days: "4 Days",
      price: "₹21,499",
      image:
        "https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1200&auto=format&fit=crop",
    },

    {
      id: 7,
      title: "Andaman Island Tour",
      days: "5 Days",
      price: "₹34,999",
      image:
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop",
    },

    {
      id: 8,
      title: "Mysore Palace Trip",
      days: "3 Days",
      price: "₹16,999",
      image:
        "https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  return (
    <div className="tour-page">

      {/* NAVBAR */}
      <Navbar />

      <h1>Popular Indian Tour Plans</h1>

      <div className="tour-cards">

        {tours.map((tour) => (
          <div className="tour-card" key={tour.id}>

            <img src={tour.image} alt={tour.title} />

            <div className="tour-info">

              <h3>{tour.title}</h3>

              <p>{tour.days}</p>

              <span>{tour.price}</span>

              <button className="book-btn">
                Book Now
              </button>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
};

export default Tours;