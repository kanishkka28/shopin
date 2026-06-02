import React, { useState } from "react";
import "./Sale.css";

function Sale() {
const [popup, setPopup] = useState(false);
  const saleProducts = [

    {
      id: 1,
      name: "iPhone Pro Max",
      oldPrice: "₹89,999",
      newPrice: "₹69,999",
      image:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1000"
    },

    {
      id: 2,
      name: "Gaming Headphones",
      oldPrice: "₹7,999",
      newPrice: "₹4,999",
      image:
        "https://images.unsplash.com/photo-1484704849700-f032a568e944?q=80&w=1000",
    },

    {
      id: 3,
      name: "Smart Watch",
      oldPrice: "₹9,999",
      newPrice: "₹5,999",
      image:
        "https://images.unsplash.com/photo-1546868871-7041f2a55e12?q=80&w=1000"
    },

    {
      id: 4,
      name: "Sneakers",
      oldPrice: "₹5,499",
      newPrice: "₹3,499",
      image:
        "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=1000",

    },

    {
      id: 5,
      name: "Bluetooth Speaker",
      oldPrice: "₹6,999",
      newPrice: "₹3,999",
      image:
        "https://images.unsplash.com/photo-1589003077984-894e133dabab?q=80&w=1000"
    },

    {
      id: 6,
      name: "DSLR Camera",
      oldPrice: "₹69,999",
      newPrice: "₹54,999",
      image:
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1000"
    }

  ];
  const addToCart = async (product) => {

  try {

    const response = await fetch(
      "http://localhost:5000/api/cart",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          title: product.name,
          price: product.newPrice,
          image: product.image,
        }),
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
    <div className="sale-page">

      <div className="sale-header">
        <h1>🔥 Mega Sale Collection</h1>
        <p>Premium products with exciting discounts</p>
      </div>

      <div className="sale-grid">

        {saleProducts.map((product) => (

          <div className="sale-card" key={product.id}>

            <div className="sale-badge">
              SALE
            </div>

            <img
              src={product.image}
              alt={product.name}
            />

            <div className="sale-content">

              <h2>{product.name}</h2>

              <div className="price-section">

                <span className="old-price">
                  {product.oldPrice}
                </span>

                <span className="new-price">
                  {product.newPrice}
                </span>

              </div>

             <button
  className="buy-btn"
  onClick={() => addToCart(product)}
>
  Add To Cart
</button>

            </div>

          </div>

        ))}

      </div>
{popup && (
  <div className="cart-popup">
     Product Added To Cart Successfully!
  </div>
)}
    </div>
  );
}

export default Sale;