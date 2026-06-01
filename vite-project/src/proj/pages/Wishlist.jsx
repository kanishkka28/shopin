import React, { useEffect, useState } from "react";

function Wishlist() {

  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);

  /* ==============================
     FETCH WISHLIST ITEMS
  ============================== */

  useEffect(() => {

    fetchWishlistItems();

  }, []);

  const fetchWishlistItems = async () => {

    try {

      const response = await fetch(
        "http://localhost:5000/api/wishlist"
      );

      const data = await response.json();

      setWishlist(data);

    } catch (error) {

      console.log(
        "Error fetching wishlist:",
        error
      );

    } finally {

      setLoading(false);

    }

  };

  /* ==============================
     REMOVE ITEM
  ============================== */

  const removeFromWishlist = async (id) => {

    try {

      const response = await fetch(
        `http://localhost:5000/api/wishlist/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      console.log(data);

      // UPDATE UI
      setWishlist((prevWishlist) =>
        prevWishlist.filter(
          (item) => item._id !== id
        )
      );

    } catch (error) {

      console.log(
        "Error removing wishlist item:",
        error
      );

    }

  };

  return (

    <div style={{ padding: "30px" }}>

      <h1 className="Wishlist-title">
        Wishlist
      </h1>

      {/* LOADING */}
      {loading ? (

        <p className="empty">
          Loading wishlist...
        </p>

      ) : wishlist.length === 0 ? (

        <p className="empty">
          Wishlist is empty
        </p>

      ) : (

        <div
          style={{
            display: "flex",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >

          {wishlist.map((item) => (

            <div
              key={item._id}
              style={{
                border: "1px solid #ddd",
                padding: "15px",
                width: "250px",
                borderRadius: "10px",
                textAlign: "center",
                background: "#fff",
              }}
            >

              <img
                src={item.image}
                alt={item.title}
                style={{
                  width: "100%",
                  height: "220px",
                  objectFit: "cover",
                  borderRadius: "10px",
                }}
              />

              <h2>{item.title}</h2>

              <p
                style={{
                  fontWeight: "bold",
                  fontSize: "18px",
                }}
              >
                ₹ {item.price}
              </p>

              <button
                onClick={() =>
                  removeFromWishlist(item._id)
                }
                style={{
                  background: "red",
                  color: "white",
                  border: "none",
                  padding: "10px 15px",
                  borderRadius: "5px",
                  cursor: "pointer",
                  marginTop: "10px",
                }}
              >
                Remove ❌
              </button>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default Wishlist;