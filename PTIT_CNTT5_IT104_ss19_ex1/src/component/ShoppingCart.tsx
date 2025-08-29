import { useMemo } from "react";
interface Items {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

function ShoppingCart() {
  const cartItems: Items[] = [
    { id: 1, name: "A", price: 20000, quantity: 2 },
    { id: 2, name: "B", price: 10000, quantity: 1 },
  ];
  const total = useMemo(() => {
    let sum = 0;
    for (let i = 0; i < cartItems.length; i++) {
      sum += cartItems[i].price * cartItems[i].quantity;
    }
    return sum;
  }, [cartItems]);
  return (
    <>
      <h3>Tổng tiền: {total.toLocaleString()}</h3>
    </>
  );
}

export default ShoppingCart;
