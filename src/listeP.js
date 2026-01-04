// import React, {useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";

// export default function roduit(){
//   const navigate=useNavigate();
//   const [Produit,setProduit]=useState([{}])
//   const [Errorsupprimer,setErrorsupprimer]=useState("")
//     useEffect(()=>{
// axios.get("http://localhost:3004/produits").then((res)=>{
//   setProduit(res.data)
// })
//     },[]);
//     const supprimer=(id)=>{
//         //supprimer le post from backend
//         axios.delete("http://localhost:3004/produits/"+id).then((res)=>{
//             if(res.status == 200)
//             {
//                 //supprimer le post from listpots
//                 const listReste=Produit.filter(item=>(item.id!=id))
//                 setProduit(listReste)
               
//             }
//             else
//             {
//                 setErrorsupprimer("<span style='color:red'>Erreur de suppression</span>");
//             }

//         })
//     }

//     //naviguer vers la components Modifier en envoyant le post à modifié
//     // dans  {state:{post:post}}
//     const modifier=(produit)=>{
//         navigate("/produits/modifier/",{state:{post:produit}})
//     }
//   return(<div>
//     <table>
//       <tr>
//         <thead>
//           <th>Id</th>
//           <th>Nom</th>
//           <th>Quantite</th>
//         </thead>
//         <tbody>

//         </tbody>
//       </tr>
//     </table>
//   </div>)
// }


import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function ListProduit() {
  const navigate = useNavigate();
  const [listeProduit, setListeProduit] = useState([{}]);
  const [errorsupprimer, setErrorsupprimer] = useState("");
  const [Recherche, setRecherche] = useState("");

  useEffect(() => {
    axios.get("http://localhost:3004/produits").then((res) => {
      setListeProduit(res.data);
    }).catch((error) => {
      console.error("Error fetching data:", error);
    });
  }, []);

  const supprimer = (id) => {
    axios.delete(`http://localhost:3004/produits/${id}`).then((res) => {
      if (res.status === 200) {
        const listReste = listeProduit.filter((item) => item.id !== id);
        setListeProduit(listReste);
      } else {
        setErrorsupprimer("<span style='color:red'>Erreur de suppression</span>");
      }
    });
  };

  const modifier = (Produit) => {
    navigate("/produits/modifier/", { state: { Produit: Produit } });
  };

  const Rechercher = () => {
    axios.get(`http://localhost:3004/produits?nom=${Recherche}`).then((res) => {
      setListeProduit(res.data);
    });
  };

  return (
    <div>
      <div>
        <input
          type="text"
          placeholder="Search by name"
          value={Recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
        <button onClick={Rechercher}>Recherche</button>
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nom</th>
            <th>Qunatite</th>
          </tr>
        </thead>
        <tbody>
          {listeProduit.map((Produit) => (
            <tr >
              <td>{Produit.id}</td>
              <td>{Produit.nom}</td>
              <td>{Produit.qte}</td>
              <td>
                <button onClick={() => supprimer(Produit.id)}>Supprimer</button>
                <button onClick={() => modifier(Produit)}>Modifier</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {errorsupprimer}
    </div>
  );
}