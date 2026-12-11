import {
  CalendarDays,
  Filter,
  RotateCcw
} from "lucide-react";

function FilterBar({
  dateRange,
  setDateRange,
  category,
  setCategory,
  status,
  setStatus,
  onReset
}) {
  return (
    <div className="filter-bar">
      <div className="filter-title">
        <Filter size={19} />
        <span>Filters</span>
      </div>

      <div className="filter-group">
        <label>Date Range</label>
        <div className="filter-input">
          <CalendarDays size={17} />
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
          >
            <option value="all">All Time</option>
            <option value="today">Today</option>
            <option value="week">Last 7 Days</option>
            <option value="month">Last 30 Days</option>
          </select>
        </div>
      </div>

      <div className="filter-group">
        <label>Category</label>
        <select
          className="simple-filter"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Fashion">Fashion</option>
          <option value="Home">Home</option>
          <option value="Beauty">Beauty</option>
        </select>
      </div>

      <div className="filter-group">
        <label>Order Status</label>
        <select
          className="simple-filter"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Completed">Completed</option>
          <option value="Processing">Processing</option>
          <option value="Pending">Pending</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>

      <button className="reset-filter" onClick={onReset}>
        <RotateCcw size={15} />
        Reset
      </button>
    </div>
  );
}

export default FilterBar;