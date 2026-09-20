import { useState } from "react";

function ShoppingCart() {
    const [menu, setMenu] = useState([
        {
            id: 1,
            name: "pizza",
            price: 25800
        },
        {
            id: 2,
            name: "salad",
            price: 45800
        },
        {
            id: 3,
            name: "apple",
            price: 65800
        },
        {
            id: 4,
            name: "orange",
            price: 15800
        }
    ]);


    const [cart, setCart] = useState([]);



    function addToCart(product) {
        setCart(prevCart => [...prevCart, product])
    }

    const totalPrice = cart.reduce((prev, current) => prev + current.price, 0);

    return (
        <>
            <div>
                <p>List of products on cart</p>
                <ul>
                    {
                        cart.map((cartProduct, index) => (
                            <li key={index}>
                                {cartProduct.id} <br />
                                {cartProduct.name} <br />
                                {cartProduct.price} <br />
                                -------------------------<br />
                            </li>
                        ))
                    }
                </ul>
                <p>Total price: {totalPrice}</p>


            </div>



            <p>List of food</p>
            <ul>
                {
                    menu.map(product => (
                        <li key={product.id}>
                            {product.id} <br />
                            {product.name} <br />
                            {product.price} <br />
                            <button onClick={() => addToCart(product)}>Buy</button><br />
                            -------------------------<br />
                        </li>
                    ))
                }
            </ul>
        </>
    );
}

export default ShoppingCart;