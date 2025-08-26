import { Route, Routes } from "react-router-dom";
import Home from "./Components/Home";
import UpdateCustomer from "./Components/UpdateCustomer";
import TakeInput from "./Components/TakeInput";
import ProductDetails from "./Components/Product-Details";

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<TakeInput />} />
        <Route path="/get-info/:number" element={<Home />} />
        <Route path="/update-individual/:id" element={<UpdateCustomer />} />
        <Route
          path="/product-details/:accountId"
          element={<ProductDetails />}
        />
        {/* <Route path="/product-details" element={<ProductDetails />} /> */}
      </Routes>
    </>
  );
}
