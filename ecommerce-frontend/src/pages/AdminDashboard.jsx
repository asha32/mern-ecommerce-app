
import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";

function AdminDashboard() {
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch all dashboard data
  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError("");

      const results = await Promise.allSettled([
        axiosInstance.get("/orders/all"),
        axiosInstance.get("/auth/all"),
        axiosInstance.get("/products")
      ]);

      const errors = [];

      // Orders
      if (results[0].status === "fulfilled") {
        const data = results[0].value.data;

        setOrders(
          Array.isArray(data) ? data : data.orders || []
        );
      } else {
        errors.push("Orders");
      }

      // Users
      if (results[1].status === "fulfilled") {
        const data = results[1].value.data;

        setUsers(
          Array.isArray(data) ? data : data.users || []
        );
      } else {
        errors.push("Users");
      }

      // Products
      if (results[2].status === "fulfilled") {
        const data = results[2].value.data;

        setProducts(
          Array.isArray(data) ? data : data.products || []
        );
      } else {
        errors.push("Products");
      }

      if (errors.length > 0) {
        setError(
          `Failed to load: ${errors.join(", ")}. Check your backend routes and admin authorization.`
        );
      }

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to load dashboard data"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Update order status
  const updateStatus = async (orderId, status) => {
    try {
      await axiosInstance.put(
        `/orders/${orderId}/status`,
        { status }
      );

      alert("Order status updated successfully!");

      fetchDashboardData();

    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Failed to update order status"
      );
    }
  };

  // Order statistics
  const totalOrders = orders.length;

  const pendingOrders = orders.filter(
    order => order.status === "Pending"
  ).length;

  const deliveredOrders = orders.filter(
    order => order.status === "Delivered"
  ).length;

  const cancelledOrders = orders.filter(
    order => order.status === "Cancelled"
  ).length;

  // Revenue from delivered orders only
  const totalRevenue = orders
    .filter(order => order.status === "Delivered")
    .reduce(
      (total, order) =>
        total + Number(order.totalAmount || 0),
      0
    );

  // User statistics
  const totalUsers = users.length;

  // Product statistics
  const totalProducts = products.length;

  const availableProducts = products.filter(
    product => Number(product.stock) > 0
  ).length;

  const outOfStockProducts = products.filter(
    product => Number(product.stock) === 0
  ).length;

  const totalStock = products.reduce(
    (total, product) =>
      total + Number(product.stock || 0),
    0
  );

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary"></div>
        <p className="mt-2">Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="container-fluid bg-light min-vh-100 py-4">
      <div className="container">

        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-bold">Admin Dashboard</h2>

          <button
            className="btn btn-outline-primary"
            onClick={fetchDashboardData}
          >
            Refresh Dashboard
          </button>
        </div>

        {error && (
          <div className="alert alert-danger">
            {error}
          </div>
        )}

        {/* User and Product Statistics */}
        <h5 className="fw-bold mb-3">
          Users & Products
        </h5>

        <div className="row g-3 mb-4">

          <div className="col-md-3">
            <div className="card shadow-sm border-0 p-3 h-100">
              <h6>Total Users</h6>
              <h2 className="text-primary">{totalUsers}</h2>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card shadow-sm border-0 p-3 h-100">
              <h6>Total Products</h6>
              <h2 className="text-info">{totalProducts}</h2>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card shadow-sm border-0 p-3 h-100">
              <h6>Available Products</h6>
              <h2 className="text-success">
                {availableProducts}
              </h2>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card shadow-sm border-0 p-3 h-100">
              <h6>Out of Stock</h6>
              <h2 className="text-danger">
                {outOfStockProducts}
              </h2>
            </div>
          </div>

        </div>

        {/* Order Statistics */}
        <h5 className="fw-bold mb-3">
          Order Statistics
        </h5>

        <div className="row g-3 mb-4">

          <div className="col-md-3">
            <div className="card shadow-sm border-0 p-3 h-100">
              <h6>Total Orders</h6>
              <h2 className="text-primary">{totalOrders}</h2>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card shadow-sm border-0 p-3 h-100">
              <h6>Pending Orders</h6>
              <h2 className="text-warning">{pendingOrders}</h2>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card shadow-sm border-0 p-3 h-100">
              <h6>Delivered Orders</h6>
              <h2 className="text-success">{deliveredOrders}</h2>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card shadow-sm border-0 p-3 h-100">
              <h6>Cancelled Orders</h6>
              <h2 className="text-danger">{cancelledOrders}</h2>
            </div>
          </div>

        </div>

        {/* Revenue and Stock */}
        <div className="row g-3 mb-4">

          <div className="col-md-6">
            <div className="card shadow-sm border-0 p-3">
              <h6>Total Revenue</h6>
              <h2 className="text-success">
                ₹{totalRevenue.toFixed(2)}
              </h2>
              <small className="text-muted">
                Revenue from delivered orders
              </small>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card shadow-sm border-0 p-3">
              <h6>Total Available Stock</h6>
              <h2 className="text-primary">{totalStock}</h2>
              <small className="text-muted">
                Combined stock quantity of all products
              </small>
            </div>
          </div>

        </div>

        {/* Customer Orders */}
        <div className="card shadow-sm border-0">

          <div className="card-header bg-white py-3">
            <h5 className="mb-0">Customer Orders</h5>
          </div>

          <div className="card-body">

            <div className="table-responsive">
              <table className="table table-hover align-middle">

                <thead className="table-dark">
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Products</th>
                    <th>Total</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Update Status</th>
                  </tr>
                </thead>

                <tbody>
                  {orders.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="text-center py-4">
                        No orders found
                      </td>
                    </tr>
                  ) : (
                    orders.map(order => (
                      <tr key={order._id}>

                        <td>#{order._id.slice(-6)}</td>

                        <td>
                          <strong>
                            {order.user?.name || "Unknown"}
                          </strong>
                          <br />
                          <small className="text-muted">
                            {order.user?.email || ""}
                          </small>
                        </td>

                        <td>
                          {order.items?.map((item, index) => (
                            <div key={index}>
                              {item.product?.name || "Product"} × {item.quantity}
                            </div>
                          ))}
                        </td>

                        <td>
                          ₹{Number(order.totalAmount || 0).toFixed(2)}
                        </td>

                        <td>
                          {order.createdAt
                            ? new Date(order.createdAt).toLocaleDateString()
                            : "N/A"}
                        </td>

                        <td>
                          <span className={`badge ${
                            order.status === "Delivered"
                              ? "bg-success"
                              : order.status === "Cancelled"
                              ? "bg-danger"
                              : order.status === "Pending"
                              ? "bg-warning text-dark"
                              : "bg-primary"
                          }`}>
                            {order.status}
                          </span>
                        </td>

                        <td>
                          <select
                            className="form-select form-select-sm"
                            value={order.status}
                            onChange={(e) =>
                              updateStatus(order._id, e.target.value)
                            }
                          >
                            <option value="Pending">Pending</option>
                            <option value="Processing">Processing</option>
                            <option value="Shipped">Shipped</option>
                            <option value="Delivered">Delivered</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </td>

                      </tr>
                    ))
                  )}
                </tbody>

              </table>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default AdminDashboard;
