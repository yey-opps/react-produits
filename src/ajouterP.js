// import React, { Component } from "react";

// class AddProduit extends Component {
//   render() {
//     return <div>AddProduit</div>;
//   }
// }

// export default AddProduit;

import axios from "axios";
import React, { useState } from "react";
function AddProduit() {
  //créer une variable de state contenant un Produit
  const [Produit,setProduit]=useState({"id":0,"nom":'',"qte":''})
  const [message,setMessage]=useState();
  const [errerstyle,setErreurstyle]=useState({"background":"#000","color":"#fff"})
 
  //récupérer les valeurs du input puis les enregistrées dans
  //la variable du state Produit
  const getValue=(e)=>{
    setProduit(prevProduit=>({
      ...prevProduit,
      [e.target.name]:e.target.value
    }))
  }

  //envoyer les données aux serveurs backend
  const add=()=>{
//vérifier si tout les champs sont remplis
if(Produit.id!='' && Produit.nom!='' && Produit.qte!='')
{

  axios.post("http://localhost:3004/Produits",Produit).then((res)=>{
   
   if(res.status==201)
   {
    setMessage("bien ajouter")
    setErreurstyle({"background":"#000","color":"#fff"})

   }
   else
   {
    setMessage("Erreur du BackEnd")
    setErreurstyle({"background":"red","color":"#fff"})
   }
})
}
else
{
  setMessage('Erreur tout les champs sont obligatoires')
  setErreurstyle({"background":"red","color":"#fff"})

}

  }
    return(

     <div><fieldset>
      <legend>Add new Produit</legend>
      <table className="table">
        <tr>
          <td>Id</td>
          <td><input type="number" name="id"  onChange={getValue} /></td>
        </tr>
        <tr>
          <td>Nom</td>
          <td><input type="text"  name="nom" onChange={getValue} /></td>
        </tr>
        <tr>
          <td>Quantite</td>
          <td><input type="text"  name="qte"  onChange={getValue}/></td>
        </tr>
        <tr>
          <td></td>
          <td><input type="button" onClick={add} value="Save" /></td>
        </tr>
      </table>
     <span style={errerstyle}> {message}</span>
      </fieldset></div>
     
     );
 
}

export default AddProduit;