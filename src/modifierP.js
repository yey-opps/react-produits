// import React, { Component } from "react";

// class ModifierProduit extends Component {
//   render() {
//     return <div>ModifierProduit</div>;
//   }
// }

// export default ModifierProduit;

import axios from "axios";
import React, {useState } from "react";
import {useLocation,useNavigate} from 'react-router-dom'

export default function ModifierProduit() {
  //récupérer les données envoyées par :navigate("/Produits/modifier/",{state:{Produit:Produit}})
  const location=useLocation()
  //une variable de state permettant de sauvgarder le Produit à modifié
  const [Produit,setProduit]=useState(location.state.Produit);
 
  const navigate=useNavigate();
  //récupérer les input changé et les sauvegarder dans la variable Produit du state
  const getValue=(e)=>{
    setProduit(prevProduit=>({
      ...prevProduit,
      [e.target.name]:e.target.value
    }))
  }

  const valider=()=>{
    //vérifier si tout les champs sont remplis
    if(Produit.id!="" && Produit.nom!="" && Produit.qte!="")
    {
   axios.put("http://localhost:3004/Produits/"+Produit.id,Produit).then((res)=>{
    if(res.status==200)
    {
   navigate("/Produits")
    }
   })
    }
    else
    {
      alert("Erreur :tout les champs sont obligatoires")
    }
  }
    return (<div>
       <div><fieldset>
      <legend>Modify Produit</legend>
      <table className="table">
        <tr>
          <td>Id</td>
          <td><input type="number" name="id" defaultValue={Produit.id}   disabled/></td>
        </tr>
        <tr>
          <td>Nom</td>
          <td><input type="text"  name="nom" onChange={getValue} defaultValue={Produit.nom} /></td>
        </tr>
        <tr>
          <td>Quantite</td>
          <td><input type="text"  name="qte" onChange={getValue} defaultValue={Produit.qte} /></td>
        </tr>
        <tr>
          <td></td>
          <td><input type="button"  value="Valider" onClick={valider} /></td>
        </tr>
      </table>
      </fieldset></div>
    </div>)
  }