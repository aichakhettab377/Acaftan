import { useState } from "react";
import { Link } from "react-router-dom";
import "./Panier.css";
function Panier(){
    const [panier, setPanier]= useState(
        JSON.parse(localStorage.getItem("panier")) || []
    );
    function supprimer(index){
        const nvPanier= panier.filter(
            (p,i)=>i!== index
        );
        setPanier(nvPanier);
        localStorage.setItem("panier",JSON.stringify(nvPanier));
    }
    const total = panier.reduce(
        (somme,produit)=>somme + produit.prix,0
    );
    
    return(
        <div className="panier-page">
            <h1>Mon Panier</h1>
            {panier.length === 0?(
                <p>Votre panier est vide.</p>
            ): (
                <>
                {panier.map((produit,index)=>(
                    <div className="panier" key={index}>
                        <img src={produit.image} alt={produit.nom}/>
                        <div>
                            <h3>{produit.nom}</h3>
                            <p>Type : {produit.mode}</p>
                            <p>Prix :{produit.prix}DH</p>
                        </div>
                        <button onClick={()=>supprimer(index)}>supprimer</button>
                    </div>
                ))}
                <h2>Total : {total} DH</h2>
                <Link to="/commander" className="btn-commander">
                    Commander
                </Link>
                </>
            )}
        </div>
    )
}
export default Panier