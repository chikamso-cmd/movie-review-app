import "../styles/main.css";
import Latest from "./latest";
import Recomended from "./recomended";
import Slider from "./slider";

const Main = () => {
  return (
    <div className="maincontent">
      <Slider />
      <Recomended />
      <Latest />
    </div>
  );
};

export default Main;
