import "../styles/card.css";
import dune from "../assets/dune.jpg";
import venom from "../assets/venom.jfif";
import bad_boys from "../assets/bad_boys_4_life.jfif";

const Slider = () => {
  return (
    <div className="slider">
      <div className="slides">
        <div className="slide">
          <img src={dune} alt="dune" />

          <div className="subtitle">
            <h1>dune</h1>
            <h5>2011 Lorem, ipsum.</h5>
            <button>watch</button>
          </div>
        </div>
        <div className="slide">
          <img src={venom} alt="venom" />
          <div className="subtitle">
            <h1>venom</h1>
            <h5>2011 Lorem, ipsum.</h5>
            <button>watch</button>
          </div>
        </div>
        <div className="slide">
          <img src={bad_boys} alt="bad boys for life" />
          <div className="subtitle">
            <h1>bad boys for life</h1>
            <h5>2011 Lorem, ipsum.</h5>
            <button>watch</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Slider;
