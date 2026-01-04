import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AddProduit from './ajouterP';
import ModifierProduit from './modifierP';
import ListProduit from './listeP';


function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <table>
          <div className='T'>
            <tr>

              <td><a href="/produits" className='A'>Liste produits</a></td>
              <td><a href="/produits/add" className='A'>Ajouter un nouveau produit</a></td>

              <td><a href="/clients" className='A'>Liste Clients</a></td>
              <td><a href="/clients/add" className='A'>Ajouter un nouveau client</a></td>

              <td><a href="/commands" className='A'>Liste Command</a></td>
              <td><a href="/commands/add" className='A'>Ajouter un nouveau Command</a></td>
            </tr>
          </div>
        </table>
        <br/><br/><br/><br/>
        <Routes>
          <Route path='/produits' element={<ListProduit />} />
          <Route path='/produits/add' element={<AddProduit />} />
          <Route path='/produits/modifier' element={<ModifierProduit />} />
{/* 
          <Route path='/clients' element={<ListeClients />} />
          <Route path='/clients/add' element={<AddClient />} />
          <Route path='/clients/modifier' element={<ModifierClient />} /> */}

          {/* <Route path='/commands' element={<ListeCommand />} />
          <Route path='/commands/add' element={<AddCommand />} />
          <Route path='/commands/modifier' element={<Modifiercommand />} /> */}
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
