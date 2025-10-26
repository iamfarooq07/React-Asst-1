import "./App.css";
import Card from "./component/Card";
import ProductInfo from "./component/ProductInfo";

let products = [
  {
    name: "Laptop",
    price: 8000,
    status: true,
  },
  {
    name: "Mobile",
    price: 5000,
    status: false,
  },
  {
    name: "AirPods",
    price: 15000,
    status: true,
  },
];
// Question 1:
// // Show all products by sorting on price (low high)

// function App() {
//   let sorting = products.sort((a, b) => a.price - b.price);
//   // console.log(sorting);

//   return (
//     <div>
//       <h1 style={{ color: "red" }}>Product Low to High</h1>
//       {sorting.map((m, i) => (
//         <Card key={i} name={m.name} price={m.price} status={m.status} />
//       ))}
//     </div>
//   );
// }
// ===========================================

// Question 2:
// Show only those products whose price is greater than 45000, sorted by price (high to low)

// function App() {
//   let sorting = products.sort((a, b) => b.price - a.price);
//   console.log(sorting);

//   return (
//     <div>
//       <h1 style={{ color: "red" }}>Product Higt to Low</h1>
//       {sorting.map((m, index) => (
//         <Card key={index} name={m.name} price={m.price} status={m.status} />
//       ))}
//     </div>
//   );
// }
// ===========================================

// Question 3:
// Show all products after increasing their price by 10%.

// function App() {
//   let increasing = products
//     .map((product) => ({
//       ...product,
//       price: product.price * 1.1,
//     }))
//     .map((m, i) => (
//       <Card key={i} name={m.name} price={m.price} status={m.status} />
//     ));

//   return <div>{increasing}</div>;
// }
// ===========================================

// Question 4
// Show all products whose name starts with 'a' or 'A'

// function App() {
//   let name = products
//     .filter((m) => m.name.toUpperCase().startsWith("A"))
//     .map((m, i) => (
//       <Card key={i} name={m.name} price={m.price} status={m.status} />
//     ));
//   return <div>{name}</div>;
// }
// ===========================================

// Question 5
// Show top 3 most expensive products

// function App() {
//   let sorting = products.sort((a, b) => b.price - a.price);
//   console.log(sorting);

//   return (
//     <div>
//       {sorting.map((m, index) => (
//         <Card key={index} name={m.name} price={m.price} status={m.status} />
//       ))}
//     </div>
//   );
// }

// Question 6
// Show all products with price labeled as (Below average or Above average)

function average() {
  let total = products.reduce((acc, red) => acc + red.price, 0);
  console.log(total);
  return total / products.length;
}
function App() {
  let avg = average();
  return (
    <div>
      {products.map((product, index) => (
        <ProductInfo
          key={index}
          product={product}
          isAboveAvg={product.price > avg}
        />
      ))}
    </div>
  );
}
export default App;
