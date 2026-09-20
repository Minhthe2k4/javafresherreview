import { useState, useEffect, useRef, useContext, createContext } from "react";

function PriceMonitorDashboard() {
  const [cart, setCart] = useState([
    { id: 1, name: "Apple", price: 10, quantity: 1 },
    { id: 2, name: "Banana", price: 20, quantity: 2 },
    { id: 3, name: "Orange", price: 30, quantity: 3 },
  ]);

  const oldTotalCartPrice = useRef(0);
  const [changeMessage, setChangeMessage] = useState("0$");

  const totalCartPrice = cart.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);

  useEffect(() => {
    const prevPrice = oldTotalCartPrice.current;
    const diff = totalCartPrice - prevPrice;

    if (diff !== 0) {
      setChangeMessage(`${diff > 0 ? "+" : ""}${diff}$`);
    } else {
      setChangeMessage("0$");
    }

    oldTotalCartPrice.current = totalCartPrice;
  }, [totalCartPrice]);

  const handleIncreaseQuantity = (id) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  };

  const handleDecreaseQuantity = (id) => {
    setCart(
      (prevCart) =>
        prevCart
          .map((item) =>
            item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
          )
          .filter((item) => item.quantity > 0), // Safely remove items if quantity drops to 0
    );
  };

  const handleRemoveItem = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const myContext = createContext();

  const [theme, setTheme] = useState("white");

  const handleThemeChange = () => {
    setTheme(theme === "white" ? "pink" : "white");
  };

  return (
    <>
      <myContext.Provider value={theme}>
        <div style={{ padding: "20px", backgroundColor: theme }}>
          <h1>Price Monitor Dashboard</h1>
          <button onClick={handleThemeChange}>Change Theme</button>
          <ul>
            {cart.map((item) => (
              <li
                key={item.id}
                style={{
                  border: "1px solid #000000ff",
                  marginBottom: "10px",
                  padding: "10px",
                  listStyleType: "none",
                }}
              >
                <p>Id: {item.id}</p>
                <p>Name: {item.name}</p>
                <p>Price: {item.price}$</p>
                <p>Quantity: {item.quantity}</p>
                <button onClick={() => handleIncreaseQuantity(item.id)}>
                  +
                </button>
                <button
                  onClick={() => handleDecreaseQuantity(item.id)}
                  style={{ marginLeft: "5px" }}
                >
                  -
                </button>
                <button
                  onClick={() => handleRemoveItem(item.id)}
                  style={{ marginLeft: "10px", color: "red" }}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        </div>
      </myContext.Provider>

      <div style={{ marginTop: "20px", fontWeight: "bold" }}>
        <p>Discrepancy: {changeMessage}</p>
        <p>Old price: {oldTotalCartPrice.current}$</p>
        <p>Total Cart Price: {totalCartPrice}$</p>
      </div>
    </>
  );
}

export default PriceMonitorDashboard;
