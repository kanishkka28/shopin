import React, { useEffect, useState } from "react";

function Wishlist() {

  const [wishlist, setWishlist] = useState([]);

  // Load wishlist
  useEffect(() => {

    const savedWishlist =
      JSON.parse(localStorage.getItem("wishlist")) || [];

    setWishlist(savedWishlist);

  }, []);

  // Remove item
  const removeFromWishlist = (id) => {

    const updatedWishlist = wishlist.filter(
      (item) => item.id !== id
    );

    localStorage.setItem(
      "wishlist",
      JSON.stringify(updatedWishlist)
    );

    setWishlist(updatedWishlist);
  };

  return (

    <div style={{ padding: "30px" }}>

      <h1 className="Wishlist-title" >
        Wishlist
         </h1>

      {wishlist.length === 0 ? (

        <p className="empty">Wishlist is empty</p>

      ) : (

        <div
          style={{
            display: "flex",
            gap: "20px",
            flexWrap: "wrap"
          }}
        >

          {wishlist.map((item) => (

            <div
              key={item.id}
              style={{
                border: "1px solid #ddd",
                padding: "15px",
                width: "250px",
                borderRadius: "10px",
                textAlign: "center"
              }}
            >

              <img
                src={item.image}
                alt={item.name}
                style={{
                  width: "100%",
                  height: "220px",
                  objectFit: "cover",
                  borderRadius: "10px"
                }}
              />

              <h2>{item.name}</h2>

              <p>{item.price}</p>

              <button
                onClick={() =>
                  removeFromWishlist(item.id)
                }
                style={{
                  background: "red",
                  color: "white",
                  border: "none",
                  padding: "10px 15px",
                  borderRadius: "5px",
                  cursor: "pointer"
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