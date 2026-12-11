import {
  LayoutDashboard,
  ShoppingBag,
  BarChart3,
  Users,
  Bell,
  Search,
  Menu,
  ChevronDown
} from "lucide-react";

function Header({ onMenuClick }) {
  return (
    <header className="top-header">
      <div className="header-left">
        <button className="menu-button" onClick={onMenuClick}>
          <Menu size={23} />
        </button>

        <div className="header-brand">
          <div className="brand-icon">
            <ShoppingBag size={23} />
          </div>
          <div>
            <h2>Order<span>Flow</span></h2>
            <p>MANAGEMENT SYSTEM</p>
          </div>
        </div>
      </div>

      <div className="header-search">
        <Search size={18} />
        <input type="text" placeholder="Search anything..." />
        <span>⌘ K</span>
      </div>

      <div className="header-actions">
        <button className="notification-button">
          <Bell size={21} />
          <span className="notification-dot"></span>
        </button>

        <div className="profile-section">
          <div className="profile-avatar">AD</div>
          <div className="profile-info">
            <strong>Admin User</strong>
            <span>Administrator</span>
          </div>
          <ChevronDown size={17} />
        </div>
      </div>
    </header>
  );
}

export default Header;