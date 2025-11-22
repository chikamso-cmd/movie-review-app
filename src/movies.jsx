import Main from "./components/main";
import Navbar from "./components/navbar";
import Sidebar from "./components/sidebar";
import "./movies.css";

const Movies = () => {
  return (
    <div className="container">
      <Navbar />
      <div className="body">
        <Main />
        <Sidebar />
      </div>
    </div>
  );
};

export default Movies;
