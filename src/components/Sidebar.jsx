import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Users,
  BarChart3,
  Settings,
  HelpCircle,
  LogOut
} from "lucide-react";

function Sidebar({ activePage, setActivePage }) {
  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Orders", icon: ShoppingCart },
    { name: "Products", icon: Package },
    { name: "Customers", icon: Users },
    { name: "Analytics", icon: BarChart3 }
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-menu">
        <p className="menu-heading">MENU</p>

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className={
                activePage === item.name
                  ? "sidebar-link active"
                  : "sidebar-link"
              }
              onClick={() => setActivePage(item.name)}
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </button>
          );
        })}
      </div>

      <div className="sidebar-bottom">
        <p className="menu-heading">PREFERENCES</p>

        <button className="sidebar-link">
          <Settings size={20} />
          <span>Settings</span>
        </button>

        <button className="sidebar-link">
          <HelpCircle size={20} />
          <span>Help & Support</span>
        </button>

        <div className="sidebar-upgrade">
          <div className="upgrade-icon">✦</div>
          <h3>Grow your business</h3>
          <p>Get insights to make smarter decisions.</p>
          <button>Explore Insights</button>
        </div>

        <button className="sidebar-link logout-link">
          <LogOut size={20} />
          <span>Log Out</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;