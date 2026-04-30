import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Orders.css";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem("orders") || "[]");
    setOrders(savedOrders);
  }, []);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="orders-container">
      <h1>Order History</h1>

      {orders.length === 0 ? (
        <div className="no-orders">
          <h2>😔 No orders yet</h2>
          <p>You haven't placed any orders yet.</p>
          <button className="order-now-btn" onClick={() => navigate("/menu")}>
            Order Now
          </button>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <h3>Order #{order.id}</h3>
                <p className="order-date">{formatDate(order.date)}</p>
              </div>

              <div className="order-items">
                {order.items.map((item) => (
                  <div key={item.id} className="order-item">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="order-item-image"
                    />
                    <div className="order-item-details">
                      <h4>{item.name}</h4>
                      <p>
                        ₹{item.price} × {item.quantity}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="order-footer">
                <div className="customer-info">
                  <p>
                    <strong>Customer:</strong> {order.customer.name}
                  </p>
                  <p>
                    <strong>Phone:</strong> {order.customer.phone}
                  </p>
                  <p>
                    <strong>Address:</strong> {order.customer.address}
                  </p>
                </div>
                <div className="order-total">
                  <h3>Total: ₹{order.total}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
