import '../styles/latest.css';
import beetle from "../assets/beetle.jfif";
import demigod from "../assets/demigod.jfif";
import dolittle from "../assets/dolittle.jfif";


const Latest = () => {

    return (
      <div className="latest-container">
        <h4> latest movie </h4>
        <div className="latest-recomendations">
          <div className="latest">
            <img src={dolittle} alt="latest" />
            <div className="latest-details">
              <figcaption>
                <h4 className="title">DOLITTLE</h4>
                <h5> lorem ipsuim</h5>
              </figcaption>
              <p>55 5 stars rating </p>
            </div>
          </div>
          <div className="latest">
            <img src={dolittle} alt="latest" />
            <div className="latest-details">
              <figcaption>
                <h4 className="title">DOLITTLE</h4>
                <h5> lorem ipsuim</h5>
              </figcaption>
              <p>55 5 stars rating </p>
            </div>
          </div>
          <div className="latest">
            <img src={dolittle} alt="latest" />
            <div className="latest-details">
              <figcaption>
                <h4 className="title">DOLITTLE</h4>
                <h5> lorem ipsuim</h5>
              </figcaption>
              <p>55 5 stars rating </p>
            </div>
          </div>
          <div className="latest">
            <img src={dolittle} alt="latest" />
            <div className="latest-details">
              <figcaption>
                <h4 className="title">DOLITTLE</h4>
                <h5> lorem ipsuim</h5>
              </figcaption>
              <p>55 5 stars rating </p>
            </div>
          </div>
        </div>
      </div>
    );
}

export default Latest;
