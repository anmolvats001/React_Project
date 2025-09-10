import { Route, Routes } from "react-router-dom";
import Body from "./components/body";
import Home from "./components/home";
import Areafood from "./components/specificdet";
import { CartDet, Coordinate, Length } from "./context/context";
import { useState } from "react";
import Cart from "./components/cart";
import toast, { Toaster } from 'react-hot-toast';
import store from "./reduxfolder/store";
import { Provider } from "react-redux";
import Search from "./components/Search";
import SearchData from "./components/searchdata";

function App() {
  let [coordinate, setcoordinate] = useState({
    lat: "18.9690247",
    lng: "72.8205292",
    name: "Delhi",
  });
  let [cartdet, setcartdet] = useState([]);
  let [length, setlength] = useState(0);
  return (
    <div className="overflow-x-hidden">
      <Provider store={store}>
      <Length.Provider value={{ length, setlength }}>
      <CartDet.Provider value={{ cartdet, setcartdet }}>
        <Coordinate.Provider value={{ coordinate, setcoordinate }}>
          <Routes>
            <Route path="/" element={<Home />}>
              <Route path="/" element={<Body />} />
              <Route path="/area/:id" element={<Areafood />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/search" element={<Search/>}/>
              <Route path="/search/:name" element={<SearchData/>}/>
            </Route>
          </Routes>
        </Coordinate.Provider>
      </CartDet.Provider>
    </Length.Provider>
    <Toaster/>
    </Provider>
    </div>
  );
}
export default App;
