import { Link } from "react-router-dom";
import "./Accueil.css";
function Accueil() {
  return (
    <div className="accueil">
      
<section className="hero">

  <img
    src="caftan.jpg"
    alt="Collection Maison Khettouris"
    className="hero-img"
  />

  <div className="hero-content">
    <span>MODE & CAFTAN</span>

    <h1>
      La collection
      <strong>CAFTAN</strong>
    </h1>

    <p>
      L'élégance marocaine dans chaque détail.
    </p>

    <Link to="/collection" className="hero-btn">
      DÉCOUVRIR LA COLLECTION
    </Link>
  </div>

</section>

    </div>
  );
}

export default Accueil;