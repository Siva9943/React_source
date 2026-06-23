import React, { useState } from 'react'

export default function AddCarts(props) {
    const data = props.shoes;
    const [cartItems, setCartItems] = useState([]);

    const Click = (id) => {

        const alreadyExist = cartItems.some(
            item => item.id === id
        );
        if (alreadyExist) {
            alert("Item already in cart");
            return;
        }
        const selectedItem = data.find(
            item => item.id === id
        );
        console.log(selectedItem,"siva");
        
        setCartItems([...cartItems,{...selectedItem,quantity: 1}
        ]);
    };

    const increaseQty = (id) => {

        const updatedCart = cartItems.map(item =>
            item.id === id && item.quantity < 10
                ? {...item,quantity: item.quantity + 1}: item
        );
        console.log(updatedCart);
        setCartItems(updatedCart);
    };

    const decreaseQty = (id) => {

        const updatedCart = cartItems.map(item =>
            item.id === id && item.quantity > 1? {...item,quantity: item.quantity - 1}:item
        );
        setCartItems(updatedCart);
    };
    const onDelete = (id) => {

        const removeItem = cartItems.filter(
            item => item.id !== id
        );
        setCartItems(removeItem);
    };

    return (
        <>
            <h2>Products</h2>

            {data.map(item => (
                <div key={item.id}>
                    <span>{item.name} - ${item.price}</span>
                    <button onClick={() => Click(item.id)}>Add to Cart</button>
                </div>
            ))}
            <h2>Cart Items</h2>
            {cartItems.length === 0 ? (<p>No items in cart</p>) : (
                cartItems.map(item => (
                    <div key={item.id}>
                        <h3>{item.name}</h3>
                        <p>Price: ${item.price}</p>
                        <button onClick={() => decreaseQty(item.id)}>
                            -
                        </button>

                        <span>
                            Quantity: {item.quantity}
                        </span>

                        <button
                            onClick={() => increaseQty(item.id)}
                        >
                            +
                        </button>

                        <p>
                            Overall Price:
                            ${item.price * item.quantity}
                        </p>

                        <button
                            onClick={() => onDelete(item.id)}
                        >
                            Delete
                        </button>

                    </div>
                ))
            )}
        </>
    )
}