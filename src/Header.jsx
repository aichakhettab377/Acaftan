
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { UserRound, ShoppingBag } from "lucide-react";
import "./Header.css";

function Header() {
  const [ouvrir, setOuvrir] = useState(false);

  return (
    <header className="header">

      <div className="header-haut">

        <Link to="/" className="logo">
          <h1>MODE & CAFTAN</h1>
          <span>Design</span>
        </Link>

        <div className="header-icons">
          <Link to="/compte" title="Mon compte">
            <UserRound />
          </Link>

          <Link to="/panier" title="Mon panier">
            <ShoppingBag />
          </Link>
        </div>

      </div>

      <nav className="navigation">

        <NavLink to="/">ACCUEIL</NavLink>

        <div className="dropdown">

          <button
            className="dropdown-title"
            onClick={() => setOuvrir(!ouvrir)}
          >
            COLLECTION <span>⌄</span>
          </button>

          {ouvrir && (
            <div className="dropdown-menu">

              <Link to="/collection/caftan" onClick={() => setOuvrir(false)}>
                Caftan
              </Link>

              <Link to="/collection/takchita" onClick={() => setOuvrir(false)}>
                Takchita
              </Link>

              <Link to="/collection/djellaba" onClick={() => setOuvrir(false)}>
                Djellaba
              </Link>

            </div>
          )}

        </div>

        <NavLink to="/favoris">FAVORIS</NavLink>
        <NavLink to="/contact">CONTACT</NavLink>

      </nav>

    </header>
  );
}

export default Header;
