import Home from "./componenets/home";
import { Route, Routes } from "react-router-dom";
import Matches from "./componenets/matches";
import Nav from "./componenets/nav";
import Points from "./componenets/point";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Nav />}>
        <Route path="/" element={<Home />} />
        <Route path="matches/:id" element={<Matches />} />
        <Route path="/points" element={<Points/>}/>
      </Route>
    </Routes>
  );
}
export default App;
