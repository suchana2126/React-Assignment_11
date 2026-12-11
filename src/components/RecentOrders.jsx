import {
  MoreHorizontal,
  ArrowUpRight
} from "lucide-react";

function RecentOrders({ orders }) {
  return (
    <div className="recent-orders-card">
      <div className="recent-orders-heading">
        <div>
          <h3>Recent Orders</h3>
          <p>Track your latest customer orders</p>
        </div>

        <button className="view-all-button">
          View All <ArrowUpRight size={16} />
        </button>
      </div>

      <div className="orders-table-wrapper">
        <table className="orders-table">
          <thead>
            <tr>
              <th>ORDER ID</th>
              <th>CUSTOMER</th>
              <th>DATE</th>
              <th>CATEGORY</th>
              <th>AMOUNT</th>
              <th>STATUS</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td className="order-id">{order.id}</td>

                <td>
                  <div className="customer-cell">
                    <div className="customer-avatar">
                      {order.customer.charAt(0)}
                    </div>
                    <span>{order.customer}</span>
                  </div>
                </td>

                <td>{order.date}</td>
                <td>{order.category}</td>
                <td className="order-amount">
                  ${order.amount.toLocaleString()}
                </td>

                <td>
                  <span className={`status-badge ${order.status.toLowerCase()}`}>
                    <span className="status-dot"></span>
                    {order.status}
                  </span>
                </td>

                <td>
                  <button className="order-more">
                    <MoreHorizontal size={19} />
                  </button>
                </td>
              </tr>
            ))}

            {orders.length === 0 && (
              <tr>
                <td colSpan="7" className="no-orders">
                  No orders found for the selected filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default RecentOrders;