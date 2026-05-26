import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// COMPONENTS
import Navbar from "./proj/components/Navbar";
import { WishlistProvider } from "./proj/context/WishlistContext";
// PAGES
import Home from "./proj/pages/Home";
import About from "./proj/pages/About";
import Products from "./proj/pages/Products";
import Sale from "./proj/pages/Sale";
import Borrowhub from "./proj/pages/Borrowhub";
import Wishlist from "./proj/pages/Wishlist";
import Cart from "./proj/pages/Cart";
import Feedback from "./proj/pages/Feedback";
import Reviews from "./proj/pages/Reviews";
import Contact from "./proj/pages/Contact";
import Login from "./proj/pages/Login";
import Profile from "./proj/pages/Profile";

// STYLESHEET
import "./App.css";

function App() {
  return (
   <BrowserRouter>
  <WishlistProvider>
    <Navbar />

    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/products" element={<Products />} />
      <Route path="/sale" element={<Sale />} />
      <Route path="/borrowhub" element={<Borrowhub />} />
      <Route path="/wishlist" element={<Wishlist />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/feedback" element={<Feedback />} />
      <Route path="/reviews" element={<Reviews />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/login" element={<Login />} />
      <Route path="/profile" element={<Profile />} />
    </Routes>
  </WishlistProvider>
</BrowserRouter> 
  );
}

export default App;