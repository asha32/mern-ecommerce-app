
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import {
  removeFromCart,
  updateQuantity,
  clearCart
} from "../redux/slices/cartSlice";
import axiosInstance from "../api/axiosInstance";
import { useState } from "react";

function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector((state) => state.cart.items);
  const isAuthenticated = useSelector(
    (state) => state.auth.isAuthenticated
  );

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // const checkout = async () => {
  //   if (!isAuthenticated) {
  //     navigate("/login");
  //     return;
  //   }

  //   setLoading(true);
  //   setError("");

  //   try {
  //     await axiosInstance.post("/orders", {
  //       items: items.map((item) => ({
  //         product: item._id,
  //         quantity: item.quantity
  //       })),
  //       totalAmount: total
  //     });

  //     dispatch(clearCart());
  //     navigate("/orders");
  //   } catch (err) {
  //     setError(err.response?.data?.message || "Order placement failed");
  //   } finally {
  //     setLoading(false);
  //   }
  // };




// const checkout = async () => {
//   if (!isAuthenticated) {
//     navigate("/login");
//     return;
//   }

//   setLoading(true);
//   setError("");

//   try {
//     // Clear the previous backend cart
//     await axiosInstance.delete("/cart/clear");

//     // Save Redux cart items to MongoDB
//     for (const item of items) {
//       await axiosInstance.post("/cart/add", {
//         productId: item._id,
//         quantity: item.quantity
//       });
//     }

//     // Create order using backend cart
//     await axiosInstance.post("/orders");

//     dispatch(clearCart());
//     navigate("/orders");

//   } catch (err) {
//     setError(
//       err.response?.data?.message || "Order placement failed"
//     );
//   } finally {
//     setLoading(false);
//   }
// };



const checkout = async () => {
  if (!isAuthenticated) {
    navigate("/login");
    return;
  }

  setLoading(true);
  setError("");

  try {
    console.log("STEP 1: Clearing backend cart");

    await axiosInstance.delete("/cart/clear");

    console.log("STEP 2: Adding products to backend cart");

    for (const item of items) {
      console.log("Adding product:", item._id);

      await axiosInstance.post("/cart/add", {
        productId: item._id,
        quantity: item.quantity
      });
    }

    console.log("STEP 3: Creating order");

    const response = await axiosInstance.post("/orders");

    console.log("ORDER SUCCESS:", response.data);

    dispatch(clearCart());
    navigate("/orders");

  } catch (err) {
    console.error("CHECKOUT ERROR:", err.response?.data || err);

    setError(
      err.response?.data?.message || "Order placement failed"
    );
  } finally {
    setLoading(false);
  }
};






  return (
    <div className="container py-5">
      <h2 className="mb-4">Shopping Cart</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      {items.length === 0 ? (
        <div>
          <p>Your cart is empty.</p>
          <Link to="/" className="btn btn-primary">Shop Now</Link>
        </div>
      ) : (
        <>
          {items.map((item) => (
            <div className="card mb-3 p-3" key={item._id}>
              <div className="row align-items-center">
                <div className="col-md-2">
                  <img
                    src={item.image || "https://placehold.co/100x100"}
                    alt={item.name}
                    className="img-fluid"
                  />
                </div>

                <div className="col-md-3">
                  <h5>{item.name}</h5>
                  <p>₹{item.price}</p>
                </div>

                <div className="col-md-3">
                  <input
                    type="number"
                    min="1"
                    className="form-control"
                    value={item.quantity}
                    onChange={(e) =>
                      dispatch(updateQuantity({
                        id: item._id,
                        quantity: Number(e.target.value)
                      }))
                    }
                  />
                </div>

                <div className="col-md-2">
                  ₹{item.price * item.quantity}
                </div>

                <div className="col-md-2">
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => dispatch(removeFromCart(item._id))}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}

          <div className="text-end mt-4">
            <h4>Total: ₹{total}</h4>
            <button
              className="btn btn-primary mt-2"
              onClick={checkout}
              disabled={loading}
            >
              {loading ? "Placing Order..." : "Place Order"}
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
