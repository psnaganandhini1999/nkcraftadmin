import { NavLink, useNavigate } from "react-router-dom";
import { H3, P } from "../assets/css/styledcomponents";

const Sidebar = () => {
  const navigate = useNavigate();
  const clearLocalStorage = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    // window.location.reload();
    navigate("/admin")
  }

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

        <NavLink to="/admin/products">
          All Products
        </NavLink>

        <NavLink to="/admin/categories">
          All Categories
        </NavLink>
        
        <NavLink to="/admin/customers">
          👥 Customers
        </NavLink>

        {/* <NavLink to="/admin/coupons">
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
        </NavLink> */}

        <NavLink to="" onClick={() => clearLocalStorage()}>
          Logout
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