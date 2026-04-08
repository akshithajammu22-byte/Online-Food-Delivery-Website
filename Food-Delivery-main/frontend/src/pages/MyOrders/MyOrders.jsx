import React, { useContext, useEffect, useState } from "react";
import "./MyOrders.css";
import { StoreContext } from "../../context/StoreContext";
import axios from "axios";
import { assets } from "../../assets/frontend_assets/assets";

const MyOrders = () => {
  const { url, token } = useContext(StoreContext);
  const [data, setData] = useState([]);

  const fetchOrders = async () => {
    const response = await axios.post(
      url + "/api/order/userorders",
      {},
      { headers: { token } }
    );
    if (response.data.success) {
      setData(response.data.data);
    }
  };

  useEffect(() => {
    if (token) {
      fetchOrders();
    }
  }, [token]);
  return (
    <div className="my-orders">
      <h2>My Orders</h2>
      <div className="container">
        {data.length === 0 ? (
          <div className="no-orders">
            <p>You haven't placed any orders yet!</p>
            <button onClick={() => window.location.href = "/"}>Go Order Something Delicious</button>
          </div>
        ) : (
          data.map((order, index) => {
            return (
              <div key={index} className="my-orders-order">
                <img src={assets.parcel_icon} alt="" />
                <div className="order-details">
                  <p className="order-items">
                    {order.items.map((item, i) => (
                      <span key={i}>
                        {item.name} <b>x{item.quantity}</b>
                        {i < order.items.length - 1 ? ", " : ""}
                      </span>
                    ))}
                  </p>
                  <p className="order-id">Order ID: #{order._id.slice(-6)}</p>
                </div>
                <p className="order-price">₹{order.amount}.00</p>
                <p className="order-count">Items: {order.items.length}</p>
                <p className="order-status">
                  <span>&#x25cf;</span>
                  <b> {order.status}</b>
                </p>
                <button onClick={fetchOrders} className="track-btn">Track Order</button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default MyOrders;
