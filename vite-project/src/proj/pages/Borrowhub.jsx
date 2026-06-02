import React, { useState } from "react";
import "./Borrowhub.css";
import { useNavigate } from "react-router-dom";

function Borrowhub() {
  const navigate = useNavigate();

 const [days, setDays] = useState(1);
const [popup, setPopup] = useState(false);
 

  const products = [
    { id: 1, name: "iPhone 15 Pro Max", price: 2999, image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?q=80&w=1000" },
    { id: 2, name: "Samsung Galaxy S24", price: 3999, image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?q=80&w=1000" },
    { id: 3, name: "MacBook Pro M3", price: 4499, image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1000" },
    { id: 4, name: "Dell XPS 15", price: 3499, image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=1000"  },
    { id: 5, name: "iPad Pro", price: 2999, image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=1000" },
    { id: 6, name: "Sony Headphones", price: 1999, image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=1000" },
    { id: 7, name: "Apple Watch Ultra", price: 999, image: "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?q=80&w=1000", },
    { id: 8, name: "Canon DSLR Camera", price: 3999, image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1000" },
    { id: 9, name: "DJI Drone", price: 2199, image: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?q=80&w=1000"},
    { id: 10, name: "Gaming PC RTX", price: 3499, image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?q=80&w=1000" },
    { id: 11, name: "PlayStation 5", price: 2999, image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?q=80&w=1000" },
    { id: 12, name: "Xbox Series X", price: 4099, image:"https://images.unsplash.com/photo-1621259182978-fbf93132d53d?q=80&w=1000"  },
    { id: 13, name: "Smart TV", price: 4899, image: "https://images.unsplash.com/photo-1593784991095-a205069470b6?q=80&w=1000" },
    { id: 14, name: "JBL Speaker", price: 999, image: "https://images.unsplash.com/photo-1589003077984-894e133dabab?q=80&w=1000" },
    { id: 15, name: "VR Headset", price: 799, image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?q=80&w=1000" },
    { id: 16, name: "Keyboard", price: 549, image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1000" },
    { id: 17, name: "Mouse", price: 379, image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?q=80&w=1000" },
    { id: 18, name: "GoPro Camera", price: 649, image:"https://images.unsplash.com/photo-1512790182412-b19e6d62bc39?q=80&w=1000", },
    { id: 19, name: "AirPods Pro", price: 549, image: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?q=80&w=1000", },
    { id: 20, name: "Smart Home Hub", price: 2099, image: "https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=1000" }
  ];

  const getRentPrice = (price, d) => {
    if (d === 1) return price;
    if (d === 2) return price + 100;
    if (d === 3) return price + 200;
    return price + (d - 1) * 100;
  };

const handleBuy = async (product) => {

  const item = {
    title: product.name,
    price: `₹${getRentPrice(product.price, days)} (${days} Day Rent)`,
    image: product.image,
  };

  try {

    const response = await fetch(
      "http://localhost:5000/api/cart",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(item),
      }
    );

    const data = await response.json();

    console.log(data);

    if(response.ok){

      setPopup(true);

      setTimeout(() => {
        setPopup(false);
      }, 2500);

    }else{

      alert("Failed to add item");

    }

  } catch (error) {

    console.log(error);

    alert("Server connection error");

  }

};

  return (
    <div className="rent-page">

      <div className="rent-header">
        <h1>Electronic Rentals</h1>
        <p>Premium gadgets available for rent</p>

        <div className="days-box">
          <button onClick={() => setDays(1)}>1 Day</button>
          <button onClick={() => setDays(2)}>2 Days</button>
          <button onClick={() => setDays(3)}>3 Days</button>
        </div>
      </div>

      <div className="rent-grid">
        {products.map((p) => {
          const rentPrice = getRentPrice(p.price, days);

          return (
            <div className="rent-card" key={p.id}>
              <img src={p.image} alt={p.name} />

              <div className="rent-content">
                <h2>{p.name}</h2>
                <p className="old-price">₹{p.price}</p>
                <p className="price">
                  ₹{rentPrice} / {days} day(s)
                </p>

                <button
                  className="buy-btn"
                  onClick={() => handleBuy(p)}
                >
                  Buy Now
                </button>
              </div>
            </div>
          );
        })}
      </div>
{popup && (
  <div className="cart-popup">
     Rental Product Added To Cart
  </div>
)}
    </div>
  );
}

export default Borrowhub;