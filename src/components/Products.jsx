import ProductItem from "./ProductItem";
import classes from "./Products.module.css";

const DUMMY_PRODUCTS = [
  {
    id: "p1",
    price: 6,
    title: "Test",
    description: "This is a first product - amazing!",
  },
  {
    id: "p2",
    price: 12,
    title: "Premium Widget",
    description: "An upgraded widget with extra features.",
  },
  {
    id: "p3",
    price: 18,
    title: "Deluxe Gadget",
    description: "The ultimate gadget for power users.",
  },
];

const Products = () => {
  return (
    <section className={classes.products}>
      <h2>BUY YOUR FAVORITE PRODUCTS</h2>
      <ul>
        {DUMMY_PRODUCTS.map((product) => (
          <ProductItem key={product.id} {...product} />
        ))}
      </ul>
    </section>
  );
};

export default Products;