
import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const getOrders = async () => {
      try {
        const response = await axiosInstance.get("/orders/my-orders");
        setOrders(response.data.orders || response.data);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load orders");
      } finally {
        setLoading(false);
      }
    };

    getOrders();
  }, []);

  if (loading) return <div className="container py-5">Loading orders...</div>;

  return (
    <div className="container py-5">
      <h2 className="mb-4">My Orders</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      {!error && orders.length === 0 && <p>No orders found.</p>}

      {orders.map((order) => (
        <div className="card p-3 mb-3" key={order._id}>
          <h5>Order ID: {order._id}</h5>
          <p>Status: {order.status || "Processing"}</p>
          <p>Total: ₹{order.totalAmount}</p>
          <small>
            Date: {new Date(order.createdAt).toLocaleDateString()}
          </small>
        </div>
      ))}
    </div>
  );
}

export default Orders;
