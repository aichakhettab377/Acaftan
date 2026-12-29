import { useParams } from "react-router-dom";
import "./Collection.css";

function Collection() {
  const { type } = useParams();

  const collections = {
    caftan: [
      { image: "/caftan1.jpg", achat: 2500, location: 500 }
    ],

    takchita: [
      { image: "/takchita1.jpeg", achat: 4500, location: 900 },
      { image: "/takchita3.jpeg", achat: 5000, location: 1000 },
      { image: "/takchita4.jpeg", achat: 3800, location: 700 },
      { image: "/takchita5.jpeg", achat: 4200, location: 800 },
      { image: "/takchita6.jpeg", achat: 5500, location: 1200 },
      { image: "/takchita7.jpeg", achat: 4800, location: 950 },
      { image: "/takchita8.jpeg", achat: 6000, location: 1300 },
      { image: "/takchita9.jpeg", achat: 3500, location: 650 },
      { image: "/takchita10.jpeg", achat: 4000, location: 750 },
      { image: "/takchita11.jpeg", achat: 5200, location: 1100 },
      { image: "/takchita12.jpeg", achat: 4600, location: 900 },
      { image: "/takchita13.jpeg", achat: 5800, location: 1250 },
      { image: "/takchita14.jpeg", achat: 3900, location: 700 },
      { image: "/takchita15.jpeg", achat: 4300, location: 850 },
      { image: "/takchita16.jpeg", achat: 4900, location: 1000 },
      { image: "/takchita17.jpeg", achat: 6500, location: 1500 }
    ],

    djellaba: [
      { image: "/djellaba1.jpg", achat: 1200, location: 250 }
    ]
  };

  const titres = {
    caftan: "Nos Caftans",
    takchita: "Nos Takchitas",
    djellaba: "Nos Djellabas"
  };

  // Ajouter un produit au panier
  function ajouterPanier(produit, mode) {
    let data = localStorage.getItem("panier");

    let panier = JSON.parse(data) || [];

    panier.push({
      image: produit.image,
      nom: titres[type],
      mode: mode,
      prix: mode === "Achat" ? produit.achat : produit.location
    });

    localStorage.setItem("panier", JSON.stringify(panier));

    alert("Produit ajouté au panier !");
  }

  return (
    <div className="collection-page">

      <div className="collection-title">
        <span>MODE & CAFTAN</span>
        <h1>{titres[type]}</h1>
        <p>Découvrez notre collection</p>
      </div>

      <div className="collection-produits">
        {collections[type]?.map((produit, index) => (
          <div className="produit" key={index}>

            <img src={produit.image} alt={titres[type]} />

            <div className="prix">
              <p>Achat : {produit.achat} DH</p>
              <p>Location : {produit.location} DH</p>
            </div>

            <div className="boutons-produit">

              <button
                onClick={() => ajouterPanier(produit, "Achat")}
              >
                Acheter
              </button>

              <button
                onClick={() => ajouterPanier(produit, "Location")}
              >
                Louer
              </button>

            </div>

          </div>
        ))}
      </div>

    </div>
  );
}

export default Collection;