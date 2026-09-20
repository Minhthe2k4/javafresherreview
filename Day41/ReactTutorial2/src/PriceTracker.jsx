import { useState, useRef, useEffect } from "react";

function PriceTracker() {
  // When component renders: setPrice -> setPrevPriceRef -> run interface in return -> run useEffect
  // When component re-renders: setPrice -> setPrevPriceRef -> run interface in return -> run useEffect
  const [price, setPrice] = useState(100);

  // Lưu trữ giá của lần render trước đó
  // UseRef only uses the "price" value immediately when it runs for the first time, not when it re-renders
  const prevPriceRef = useRef(price);

  useEffect(() => {
    // Cập nhật lại ref sau khi component đã render xong giá trị mới
    prevPriceRef.current = price;
  }, [price]);

  return (
    <div>
      <p>Giá hiện tại: {price}</p>
      <p>Giá trước đó: {prevPriceRef.current}</p>

      <button onClick={() => setPrice(price + 50)}>Tăng giá</button>
      <button onClick={() => setPrice(price - 50)}>Giảm giá</button>
    </div>
  );
}

export default PriceTracker;
