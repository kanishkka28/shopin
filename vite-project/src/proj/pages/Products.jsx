import React, { useState } from "react";
import "./Products.css";
import { useNavigate } from "react-router-dom";

function Products() {

  const navigate = useNavigate();

  const [popup, setPopup] = useState(null);

  const [selectedCategory, setSelectedCategory] =
    useState("All");

  /* ================= CART ================= */
const addToCart = async (product) => {
  try {
console.log("Adding product:", product);
    const response = await fetch(
      "http://localhost:5000/api/cart",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        
        body: JSON.stringify({
          title: product.name,
          price: product.price,
          image: product.image,
        }),
      }
    );

    const data = await response.json();

    console.log("Status:", response.status);
    console.log("Response:", data);

    if (!response.ok) {
      throw new Error(data.message || "Failed to add item");
    }

    alert("Added to cart successfully");
    navigate("/cart");

  } catch (error) {

    console.log("FULL ERROR:", error);

    alert(error.message);

  }
};

  /* ================= WISHLIST ================= */

  
const addToWishlist = async (product) => {

  try {

    const response = await fetch(
      "http://localhost:5000/api/wishlist",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          title: product.name,
          price: product.price,
          image: product.image,
        }),
      }
    );

    const data = await response.json();

    console.log(data);

    alert("Added to wishlist successfully");

    navigate("/wishlist");

  } catch (error) {

    console.log(error);

    alert("Failed to add wishlist item");

  }

};
  /* ================= POPUPS ================= */

  const openAbout = (product) => {
    setPopup({
      type: "about",
      product,
    });
  };

  const openReviews = (product) => {
    setPopup({
      type: "reviews",
      product,
      reviews: [
        "Amazing premium quality product.",
        "Worth every rupee.",
        "Beautiful design and smooth performance.",
      ],
    });
  };

  /* ================= PRODUCTS ================= */

  const products = [

    /* ================= GADGETS ================= */

    {
      id: 1,
      category: "Gadgets",
      name: "Apple Watch",
      price: "₹2,999",
      image:
        "https://images.unsplash.com/photo-1546868871-7041f2a55e12?q=80&w=1000",
    },

    {
      id: 2,
      category: "Gadgets",
      name: "Gaming Laptop",
      price: "₹85,000",
      image:
        "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1000",
    },

    {
      id: 3,
      category: "Gadgets",
      name: "Wireless Headphones",
      price: "₹1,999",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000",
    },

    {
      id: 4,
      category: "Gadgets",
      name: "Smartphone",
      price: "₹69,999",
      image:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1000",
    },

    {
      id: 5,
      category: "Gadgets",
      name: "Gaming Keyboard",
      price: "₹2,999",
      image:
        "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?q=80&w=1000",
    },

    {
      id: 6,
      category: "Gadgets",
      name: "Gaming Mouse",
      price: "₹1,999",
      image:
        "https://images.unsplash.com/photo-1527814050087-3793815479db?q=80&w=1000",
    },

    {
      id: 7,
      category: "Gadgets",
      name: "Bluetooth Speaker",
      price: "₹2,499",
      image:
        "https://images.unsplash.com/photo-1589003077984-894e133dabab?q=80&w=1000",
    },

    {
      id: 8,
      category: "Gadgets",
      name: "DSLR Camera",
      price: "₹79,999",
      image:
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1000",
    },

    /* ================= FASHION ================= */

    {
      id: 9,
      category: "Fashion",
      name: "Sneakers",
      price: "₹2,999",
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1000",
    },

    {
      id: 10,
      category: "Fashion",
      name: "Oversized Hoodie",
      price: "₹999",
      image:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1000",
    },

    {
      id: 11,
      category: "Fashion",
      name: "Streetwear Jacket",
      price: "₹1,999",
      image:
        "https://images.unsplash.com/photo-1523398002811-999ca8dec234?q=80&w=1000",
    },

    {
      id: 12,
      category: "Fashion",
      name: "Cargo Pants",
      price: "₹1,999",
      image:
        "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1000",
    },

    {
      id: 13,
      category: "Fashion",
      name: "Denim Jacket",
      price: "₹2,499",
      image:
        "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1000",
    },

    /* ================= STUDENT SPACE ================= */

    {
      id: 14,
      category: "StudentSpace",
      name: "Study Laptop",
      price: "₹54,999",
      image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1000", 
    },
  
      
    {
      id: 15,
      category: "StudentSpace",
      name: "Notebook Set",
      price: "₹599",
      image:
       "https://images.unsplash.com/photo-1531346878377-a5be20888e57?q=80&w=1000",
    },

    {
      id: 16,
      category: "StudentSpace",
      name: "Scientific Calculator",
      price: "₹1,499",
      image:
        "https://images.unsplash.com/photo-1587145820266-a5951ee6f620?q=80&w=1000",
    },

    {
      id: 17,
      category: "StudentSpace",
      name: "Study Desk",
      price: "₹8,999",
      image:
        "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?q=80&w=1200",
    },

    {
      id: 18,
      category: "StudentSpace",
      name: "Desk Lamp",
      price: "₹1,999",
      image:
        "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1000",
    },

    /* ================= TRAVEL ================= */

    {
      id: 19,
      category: "Travel",
      name: "Travel Suitcase",
      price: "₹3,999",
      image:
  "https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?q=80&w=1000",
    },

    {
      id: 20,
      category: "Travel",
      name: "Camping Tent",
      price: "₹5,999",
     image:
  "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=1000", 
    },
    {
      id: 21,
      category: "Travel",
      name: "Travel Backpack",
      price: "₹499",
      image:
  "https://images.unsplash.com/photo-1491637639811-60e2756cc1c7?q=80&w=1000",
    },

    {
      id: 22,
      category: "Travel",
      name: "Mountain Bicycle",
      price: "₹24,999",
      image:
        "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?q=80&w=1000",
    },

    {
      id: 23,
      category: "Travel",
      name: "Travel Pillow",
      price: "₹799",
     image:
  "https://images.unsplash.com/photo-1496417263034-38ec4f0b665a?q=80&w=1000",
    },
    /* ================= HOME ================= */

    {
      id: 24,
      category: "Home",
      name: "Luxury Sofa",
      price: "₹65,999",
      image:
  "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=1000",
    },

    {
      id: 25,
      category: "Home",
      name: "Modern Bed",
      price: "₹87,999",
      image:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1000",
    },

    {
      id: 26,
      category: "Home",
      name: "Dining Table",
      price: "₹24,999",
     image:
  "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1000",
    },
    {
      id: 27,
      category: "Home",
      name: "Coffee Machine",
      price: "₹2,999",
      image:
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1000",
    },

    {
      id: 28,
      category: "Home",
      name: "Smart LED TV",
      price: "₹59,999",
      image:
        "https://images.unsplash.com/photo-1593784991095-a205069470b6?q=80&w=1000",
    },

    /* ================= ANIME ================= */

    {
      id: 29,
      category: "Anime",
      name: "Anime Hoodie",
      price: "₹1,499",
      image:
  "https://images.unsplash.com/photo-1503341504253-dff4815485f1?q=80&w=1000",
    },

    {
      id: 30,
      category: "Anime",
      name: "Anime Figure",
      price: "₹1,099",
      image:
        "https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=1000",
    },

    {
      id: 31,
      category: "Anime",
      name: "Manga Collection",
      price: "₹999",
      image:
  "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?q=80&w=1000",
    },

    {
      id: 32,
      category: "Anime",
      name: "Neon Wall Sign",
      price: "₹599",
     image:
     "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1000"
    }, 

  ];

  /* ================= FILTER ================= */

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter(
          (p) => p.category === selectedCategory
        );

  return (

    <div className="products-page">

      <h1 className="main-title">
        Premium Future Store
      </h1>

      {/* ================= CATEGORY BUTTONS ================= */}

      <div className="category-buttons">

        <button
          onClick={() => setSelectedCategory("All")}
        >
          All
        </button>

        <button
          onClick={() => setSelectedCategory("Gadgets")}
        >
          Gadgets
        </button>

        <button
          onClick={() => setSelectedCategory("Fashion")}
        >
          Fashion
        </button>

        <button
          onClick={() => setSelectedCategory("StudentSpace")}
        >
          StudentSpace
        </button>

        <button
          onClick={() => setSelectedCategory("Travel")}
        >
          Travel
        </button>

        <button
          onClick={() => setSelectedCategory("Home")}
        >
          Home
        </button>

        <button
          onClick={() => setSelectedCategory("Anime")}
        >
          Anime
        </button>

      </div>

      {/* ================= PRODUCTS ================= */}

      <div className="products-grid">

        {filteredProducts.map((p) => (

          <div className="product-card" key={p.id}>

            <img src={p.image} alt={p.name} />

            <div className="product-content">

              <h2>{p.name}</h2>

              <p className="price">{p.price}</p>

              <div className="button-row">

                <button
                  className="cart-btn"
                  onClick={() => addToCart(p)}
                >
                 Add to Cart
                </button>

                <button
                className="cart-btn"
                  onClick={() => addToWishlist(p)}
                >
                 Add to  Wishlist 
                </button>

                <button
                  className="cart-btn"
                  onClick={() => About(p)}
                >
                About the product
                </button>

                <button
                  className="cart-btn"
                  onClick={() => openReviews(p)}
                >
                  Reviews
                </button>

              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ================= POPUP ================= */}

      {popup && (

        <div
          className="popup"
          onClick={() => setPopup(null)}
        >

          <div
            className="popup-box"
            onClick={(e) => e.stopPropagation()}
          >

            <img
              src={popup.product.image}
              alt={popup.product.name}
              className="popup-image"
            />

            <h2>{popup.product.name}</h2>

            <p>{popup.product.price}</p>

            {popup.type === "reviews" && (
              <div>
                <h3>Reviews</h3>

                {popup.reviews.map((r, i) => (
                  <p key={i}>{r}</p>
                ))}
              </div>
            )}

            <button onClick={() => setPopup(null)}>
              Close
            </button>

          </div>
        </div>
      )}
    </div>
  );
}

export default Products;