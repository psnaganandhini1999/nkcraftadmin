import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside className="admin-sidebar">

      <div className="admin-logo">
        <h2>NK Crafts</h2>
        <span>HANDMADE JEWELLERY</span>
      </div>

      <nav className="sidebar-menu">

        <NavLink to="/admin/dashboard">
          🏠 Dashboard
        </NavLink>

        <NavLink to="/admin/orders">
          🛍 Orders
        </NavLink>

        <div className="sidebar-title">
          PRODUCTS
        </div>

        <NavLink to="/admin/products">
          All Products
        </NavLink>

        <NavLink to="/admin/products/create">
          Create Product
        </NavLink>

        <div className="sidebar-title">
          CATEGORIES
        </div>

        <NavLink to="/admin/categories">
          All Categories
        </NavLink>
        
        <NavLink to="/admin/categories/create">
          Create Category
        </NavLink>
        
        <NavLink to="/admin/customers">
          👥 Customers
        </NavLink>

        <NavLink to="/admin/coupons">
          🎟 Coupons
        </NavLink>

        <NavLink to="/admin/banners">
          🖼 Banners
        </NavLink>

        <NavLink to="/admin/reviews">
          ⭐ Reviews
        </NavLink>

        <NavLink to="/admin/settings">
          ⚙ Settings
        </NavLink>

      </nav>

      <div className="sidebar-business-card">
        <div className="gift-icon">
          🎁
        </div>

        <h3>Grow Your Business</h3>

        <p>
          Add new products and categories
          to attract more customers.
        </p>

        <button>
          Go to Store →
        </button>
      </div>

    </aside>
  );
};

export default Sidebar;