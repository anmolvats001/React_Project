import { Route, Routes } from "react-router-dom";
import Home from "../component/body";
import Resume from "../component/resume";
import Project from "../component/project";
import About from "../component/about";
import Body from "../component/body2";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home/>}>
        <Route path="/resume" element={<Resume/>}/>
        <Route path="/project" element={<Project/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/home" element={<Body/>}/>
      </Route>
    </Routes>
  )
}
// when we use path as * it represent if the path is not present then show this page
// else if path is present then route the element code
// path reprsent if this is writen at the end then then perform the code written in element

export default App;