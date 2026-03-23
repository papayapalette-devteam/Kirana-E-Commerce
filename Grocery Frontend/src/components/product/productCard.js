import { Plus, Minus, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useLocalization } from "../../context/LocalizationContext";
import { useState } from "react";

const ProductCard = ({ product }) => {
  const { addToCart, isInCart, getItemQuantity, updateQuantity, items } = useCart();
  const { formatCurrency } = useLocalization();
  const [isWishlisted, setIsWishlisted] = useState(false);

  const quantity = getItemQuantity(product._id);
  const inCart = isInCart(product._id);
  const cartItem = items.find((item) => item.product._id === product._id);

  const handleAddToCart = () => {
    addToCart(product, 1);
  };

  const handleIncrement = () => {
    if (cartItem) {
      updateQuantity(cartItem._id, quantity + 1);
    }
  };

  const handleDecrement = () => {
    if (cartItem && quantity > 1) {
      updateQuantity(cartItem._id, quantity - 1);
    } else if (cartItem) {
      updateQuantity(cartItem._id, 0);
    }
  };

  return (
    <div className="group relative bg-card rounded-2xl border border-border/50 overflow-hidden shadow-card hover:shadow-elevated transition-all duration-300">
      
      {/* Discount Badge */}
      {product.discount > 0 && (
        <div className="absolute top-3 left-3 z-10 px-2 py-1 bg-secondary text-secondary-foreground text-xs font-bold rounded-lg">
          {product.discount}% OFF
        </div>
      )}

      {/* Wishlist Button */}
      <button
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setIsWishlisted(!isWishlisted);
        }}
        className="absolute top-3 right-3 z-10 p-2 bg-card/80 backdrop-blur-sm rounded-full shadow-sm hover:bg-card transition-colors"
      >
        <Heart
          className={`w-4 h-4 transition-colors ${
            isWishlisted
              ? "fill-destructive text-destructive"
              : "text-muted-foreground"
          }`}
        />
      </button>

      {/* Image */}
      <Link
        to={`/product/${product.slug}`}
        className="block aspect-square p-4 bg-muted/30"
      >
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
        />
      </Link>

      {/* Content */}
      <div className="p-4 space-y-2">

        {/* Brand */}
        <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
          {product.brand}
        </p>

        {/* Name */}
        <Link to={`/product/${product.slug}`}>
          <h3 className="text-sm font-semibold text-foreground line-clamp-2 leading-snug min-h-[2.5rem] hover:text-primary transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* Unit */}
        <p className="text-xs text-muted-foreground">{product.unit}</p>

        {/* Price & Cart */}
        <div className="flex items-center justify-between gap-2 pt-1">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-foreground">
              {formatCurrency(product.price)}
            </span>

            {product.mrp > product.price && (
              <span className="text-sm text-muted-foreground line-through">
                {formatCurrency(product.mrp)}
              </span>
            )}
          </div>

          {inCart ? (
            <div className="flex items-center gap-1 bg-primary rounded-lg overflow-hidden">
              <button
                onClick={handleDecrement}
                className="p-2 text-primary-foreground hover:bg-primary/80 transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>

              <span className="px-2 text-sm font-bold text-primary-foreground min-w-[1.5rem] text-center">
                {quantity}
              </span>

              <button
                onClick={handleIncrement}
                className="p-2 text-primary-foreground hover:bg-primary/80 transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={handleAddToCart}
              className="flex items-center gap-1 px-3 py-2 bg-primary-light text-primary font-semibold text-sm rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add
            </button>
          )}
        </div>

      </div>
    </div>
  );
};

export default ProductCard;