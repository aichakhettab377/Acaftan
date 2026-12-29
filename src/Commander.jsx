import {  useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Commander.css";
function Commander(){
    const navigate = useNavigate();
    const [nom,setNom] = useState("");
    const [prenom, setPrenom]= useState("");
    const [tel,setTel] = useState("");
    const [ville,setVille] =useState("");
    const [adresse,setAdresse] = useState("");
    function confirmer(e){
        e.preventDefault();
    
    const panier= JSON.parse(localStorage.getItem("panier")) || [];

    if(panier.length === 0){
        alert("votre panier est vide ");
        return;
    }
    const commande={
        nom,
        prenom,
        tel,
        ville,
        adresse,
        produits:panier
    };
    localStorage.setItem("commande",JSON.stringify(commande));
    localStorage.removeItem("panier");
    alert("Votre commande est confirmée");
    navigate("/");
    }   

    return(
        <div className="commande">
            <h1>Finaliser ma commande</h1>
            <form onSubmit={confirmer}>
                <label>Nom</label>
                <input type="text" value={nom} onChange={(e)=>setNom(e.target.value)} required />
                <label>Prenom</label>
                <input type="text" value={prenom} onChange={(e)=>setPrenom(e.target.value)} required />
                <label>Telephone</label>
                <input type="text" value={tel} onChange={(e)=>setTel(e.target.value)} required />
                <label>Ville</label>
                <input type="text" value={ville} onChange={(e)=>setVille(e.target.value)} required />
                <label>Adresse</label>
                <input type="text" value={adresse} onChange={(e)=>setAdresse(e.target.value)} required />
                <button type="submit">Confirmer la commande</button>
            </form>
        </div>
    )
}
export default Commander;