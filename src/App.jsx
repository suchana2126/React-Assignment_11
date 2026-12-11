import { useMemo, useState } from "react";
import {
  DollarSign,
  ShoppingCart,
  Package,
  Users,
  CalendarDays
} from "lucide-react";

import {
  ThemeProvider,
  createTheme,
  CssBaseline,
  Button
} from "@mui/material";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import StatCard from "./components/StatCard";
import RevenueChart from "./components/RevenueChart";
import OrderStatusChart from "./components/OrderStatusChart";
import RecentOrders from "./components/RecentOrders";
import FilterBar from "./components/FilterBar";
import orders from "./data/orders";

import "./App.css";

const theme = createTheme({
  palette: {
    primary: {
      main: "#635bff"
    },
    background: {
      default: "#f5f6fa"
    }
  },
  typography: {
    fontFamily: "Inter, Arial, sans-serif"
  },
  shape: {
    borderRadius: 12
  }
});

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [dateRange, setDateRange] = useState("all");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const filteredOrders = useMemo(() => {
    const today = new Date("2026-12-09T23:59:59");
    const startDate = new Date(today);

    if (dateRange === "today") {
      startDate.setHours(0, 0, 0, 0);
    } else if (dateRange === "week") {
      startDate.setDate(startDate.getDate() - 6);
      startDate.setHours(0, 0, 0, 0);
    } else if (dateRange === "month") {
      startDate.setDate(startDate.getDate() - 29);
      startDate.setHours(0, 0, 0, 0);
    }

    return orders.filter((order) => {
      const orderDate = new Date(`${order.date}T12:00:00`);

      const matchesDate =
        dateRange === "all" || orderDate >= startDate;

      const matchesCategory =
        category === "All" || order.category === category;

      const matchesStatus =
        status === "All" || order.status === status;

      return matchesDate && matchesCategory && matchesStatus;
    });
  }, [dateRange, category, status]);

  const totalRevenue = filteredOrders
    .filter((order) => order.status === "Completed")
    .reduce((total, order) => total + order.amount, 0);

  const totalSales = filteredOrders.filter(
    (order) => order.status === "Completed"
  ).length;

  const totalCustomers = new Set(
    filteredOrders.map((order) => order.customer)
  ).size;

  const resetFilters = () => {
    setDateRange("all");
    setCategory("All");
    setStatus("All");
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <div className="dashboard-app">
        <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

        <div className="dashboard-layout">
          {sidebarOpen && (
            <Sidebar
              activePage={activePage}
              setActivePage={setActivePage}
            />
          )}

          <main className="dashboard-main">
            <div className="welcome-section">
              <div>
                <span className="welcome-label">
                  <CalendarDays size={15} />
                  WEDNESDAY, DECEMBER 9, 2026
                </span>

                <h1>{activePage} Overview</h1>

                <p>
                  Welcome back! Here's what's happening with your business today.
                </p>
              </div>

              <Button
                variant="contained"
                className="export-button"
                onClick={() => window.print()}
              >
                Export Report
              </Button>
            </div>

            <FilterBar
              dateRange={dateRange}
              setDateRange={setDateRange}
              category={category}
              setCategory={setCategory}
              status={status}
              setStatus={setStatus}
              onReset={resetFilters}
            />

            <section className="stats-grid">
              <StatCard
                title="Total Revenue"
                value={`$${totalRevenue.toLocaleString()}`}
                change="+12.8%"
                icon={DollarSign}
                color="purple"
                positive={true}
                subtitle="From completed orders"
              />

              <StatCard
                title="Total Sales"
                value={totalSales.toLocaleString()}
                change="+8.4%"
                icon={ShoppingCart}
                color="green"
                positive={true}
                subtitle="Completed transactions"
              />

              <StatCard
                title="Total Orders"
                value={filteredOrders.length.toLocaleString()}
                change="+5.2%"
                icon={Package}
                color="orange"
                positive={true}
                subtitle="Orders matching filters"
              />

              <StatCard
                title="Total Customers"
                value={totalCustomers.toLocaleString()}
                change="+10.6%"
                icon={Users}
                color="blue"
                positive={true}
                subtitle="Unique customers"
              />
            </section>

            <section className="charts-grid">
              <RevenueChart />
              <OrderStatusChart />
            </section>

            <section className="orders-section">
              <RecentOrders orders={filteredOrders} />
            </section>

            <footer className="dashboard-footer">
              <p>© 2026 OrderFlow. All rights reserved.</p>
              <span>Order Management Analytics Dashboard</span>
            </footer>
          </main>
        </div>
      </div>
    </ThemeProvider>
  );
}

export default App;