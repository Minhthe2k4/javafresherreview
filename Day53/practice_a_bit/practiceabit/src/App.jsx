import { useEffect, useRef, useState } from "react";
import "./App.css";

function App() {
  const [cart, setCart] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);

  const addToCart = (id) => {
    setCart((prevCart) => {
      // Kiểm tra xem sản phẩm đã có trong giỏ hàng chưa
      const existingProduct = prevCart.find((p) => p.id === id);
      if (existingProduct) {
        // Nếu có rồi thì tăng số lượng lên 1
        return prevCart.map((p) =>
          p.id === id ? { ...p, quantity: p.quantity + 1 } : p,
        );
      }

      // Nếu chưa có thì thêm vào giỏ với quantity là 1
      const productAddToCart = products.find((product) => product.id === id);
      return [...prevCart, { ...productAddToCart, quantity: 1 }];
    });
  };

  const handleQuantityIncrement = (id) => {
    setCart((prevCart) =>
      prevCart.map((p) =>
        p.id === id ? { ...p, quantity: p.quantity + 1 } : p,
      ),
    );
  };

  const handleQuantityDecrement = (id) => {
    setCart((prevCart) =>
      prevCart.map((p) =>
        // Chỉ giảm nếu số lượng lớn hơn 1
        p.id === id && p.quantity > 1 ? { ...p, quantity: p.quantity - 1 } : p,
      ),
    );
  };

  const handleNewPrice = (id) => {
    const findProduct = cart.find((cartProduct) => cartProduct.id === id);

    if (findProduct) {
      return findProduct.price * findProduct.quantity;
    }
  };

  useEffect(() => {
    setTotalPrice(
      cart.reduce((total, cartProduct) => {
        return total + cartProduct.price * cartProduct.quantity;
      }, 0),
    );
  }, [cart]);

  const products = [
    {
      id: 1,
      productName: "Iphone 16",
      price: 23999,
    },
    {
      id: 2,
      productName: "Iphone X",
      price: 24399,
    },
  ];
  return (
    <>
      <div>
        <h1>List of products</h1>
        {products.map((product) => (
          <div key={product.id}>
            <p>Id: {product.id}</p>
            <p>Product name: {product.productName}</p>
            <button onClick={() => addToCart(product.id)}>Add to cart</button>
          </div>
        ))}
      </div>

      <div>
        <h1>List of products in cart</h1>
        {cart.map((cartProduct) => (
          <div key={cartProduct.id}>
            <p>Id: {cartProduct.id}</p>
            <p>Product name: {cartProduct.productName}</p>
            <p>Quantity: {cartProduct.quantity}</p>
            <button onClick={() => handleQuantityIncrement(cartProduct.id)}>
              +
            </button>
            <button onClick={() => handleQuantityDecrement(cartProduct.id)}>
              -
            </button>
            <p>Product price: {handleNewPrice(cartProduct.id)}</p>
          </div>
        ))}
        <div>Total price: {totalPrice}</div>
      </div>
    </>
  );
}

export default App;
