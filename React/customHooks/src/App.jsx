import { Link, Route, Routes } from "react-router-dom";
import "./App.css";
import ControlledComponent from "./Components/ControlledComponents";
import { DisplayTitles } from "./Components/DisplayPosts";
import UncontrolledComponent from "./Components/UncontrolledComponent";
import UniversityValidationForm from "./Components/UniversityValidationForm";
import NotFound from "./Components/NotFound";
import HomePage from "./Components/HomePage";
import Posts from "./Components/Posts";
import CreateNewPost from "./Components/CreateNewPost";
import PostById from "./Components/PostById";
import Navbar from "./Components/Navbar";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/titles" element={<DisplayTitles />} />
        <Route path="/controlled-component" element={<ControlledComponent />} />
        <Route
          path="/uncontrolled-component"
          element={<UncontrolledComponent />}
        />
        <Route path="/form-validation" element={<UniversityValidationForm />} />
        <Route path="/posts" element={<Posts />}>
          <Route path="create/new" element={<CreateNewPost />}></Route>
          <Route path=":postId" element={<PostById />}></Route>
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
