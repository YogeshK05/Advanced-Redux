import { useDispatch } from "react-redux";
import classes from "./CartItem.module.css";
import { cartActions } from "../../store/cart-slice";

const CartItem = (props) => {
  const dispatch = useDispatch();
  const { title, quantity, total, price, id } = props.item;

  function increaseQuantityHandler(event) {
    event.preventDefault();
    dispatch(cartActions.addItemToCart(props.item));
  }

  function decreaseQuantityHandler(event) {
    event.preventDefault();
    dispatch(cartActions.removeItemFromCart(id));
  }

  return (
    <li className={classes.item}>
      <header>
        <h3>{title}</h3>
        <div className={classes.price}>
          ${total.toFixed(2)}{" "}
          <span className={classes.itemprice}>(${price.toFixed(2)}/item)</span>
        </div>
      </header>
      <div className={classes.details}>
        <div className={classes.quantity}>
          x <span>{quantity}</span>
        </div>
        <div className={classes.actions}>
          <button type="button" onClick={decreaseQuantityHandler}>
            -
          </button>
          <button type="button" onClick={increaseQuantityHandler}>
            +
          </button>
        </div>
      </div>
    </li>
  );
};

export default CartItem;
