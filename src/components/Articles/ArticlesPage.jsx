import { useActionData, useLoaderData, Form } from 'react-router-dom';
import { useState, useEffect, useMemo, useContext } from 'react';
import { ShopContext } from '../ShopContext';
import { fetchTarife, fetchJedMere, fetchGrupe, fetchProdavnice } from './ArticleLoader.jsx';
import './ArticlesPage.css';

export default function ArticlesPage() {
  const articleDatas = useLoaderData();
  const [articles, setArticles] = useState(articleDatas);
  const { shops } = useContext(ShopContext);

  const [search, setSearch] = useState("");
  const [selectedShop, setSelectedShop] = useState(shops[0]?.value || "");
  const [showModal, setShowModal] = useState(false);
  const actionData = useActionData();
  const[editingArticle,setAditingArticle]=useState(null);
  const [tarife, setTarife] = useState([]);
  const [jedMere, setJedMere] = useState([]);
  const [grupe, setGrupe] = useState([]);
  const [prodavnice, setProdavnice] = useState([]);

 
  // --- Load dropdown data ---
  useEffect(() => {
    fetchTarife().then(setTarife);
    fetchJedMere().then(setJedMere);
    fetchGrupe().then(setGrupe);
    fetchProdavnice().then(setProdavnice);
  }, []);

  // --- Filter articles ---
  const filteredData = useMemo(() => {
    return articles.filter(a => {
      const matchesSearch =
        a.naziv.toLowerCase().includes(search.toLowerCase()) ||
        a.sifraArtikla.toLowerCase().includes(search.toLowerCase());
      return matchesSearch;
    });
  }, [search, articles]);

 

  // --- Handle delete ---
  async function handleDelete(id) {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:8000/articles/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!response.ok) throw new Error("Greška pri brisanju artikla");
      setArticles(prev => prev.filter(a => a.id !== id));
    } catch (err) {
      console.error(err);
      alert("Greška pri brisanju artikla. Proveri da li artikal ima povezane stavke.");
    }
  }
  function closeModal(){
    setShowModal(false);
  }
 function handleEdit(article) {
  setEditingArticle(article); // postavljamo artikal za izmenu
  setShowModal(true);         // otvaramo modal
}
  useEffect(() => {
  if (!editingArticle) return;

  async function fetchCurrentArticle() {
    const response = await fetch(`http://localhost:8000/articles/${editingArticle.id}`);
    const data = await response.json();
    setEditingArticle(data); // sada imaš najnovije podatke iz baze
  }

  fetchCurrentArticle();
}, [editingArticle?.id]);
 
async function handleSave() {
  const response = await fetch(`http://localhost:8000/articles/${editingArticle.id}`, {
    method: 'PUT',
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(editingArticle),
  });

  const updatedArticle = await response.json();

  setArticles(prev =>
    prev.map(a => (a.id === updatedArticle.id ? updatedArticle : a))
  );

  setShowModal(false);
}

  return (
    <div className="articles-page">
      {/* --- Search & Add --- */}
     <div className="search-add-container">
  <input
    type="text"
    placeholder="Pretraži po imenu ili šifri..."
    value={search}
    onChange={e => setSearch(e.target.value)}
  />
  <button onClick={() => setShowModal(true)}>Dodaj Artikal</button>
</div>

      {/* --- Modal Form --- */}
  
  {showModal && (
  <div className="modal-overlay">
    <Form method="post" >

      <div className="form-field">
        <div>
          <label htmlFor="sifraArtikla">Šifra artikla</label>
          <input  name="sifraArtikla" id="sifraArtikla" />
        </div>
        <div>
          <label htmlFor="barkod">Barkod</label>
          <input  name="barkod" id="barkod" />
        </div>
      </div>
      <div>
        
      </div>
      <label>Naziv</label>
      <input
    name="nazivArtikla"
    
/>

     <div className="three-cols">
  <div className="form-field" style={{ flexDirection: 'column' }}>
    <label htmlFor="cena">Cena</label>
    <input type="number"  name="cena" id="cena" />
  </div>

  <div className="form-field" style={{ flexDirection: 'column' }}>
    <label htmlFor="jedMereID">Jedinica mere</label>
    <select
      name="jedMereID"
      value={editingArticle?.jedMereID || ""}
      onChange={e => setEditingArticle({...editingArticle, jedMereID: parseInt(e.target.value)})}
>
  {jedMere.map(j => (
    <option key={j.id} value={j.id}>{j.naziv}</option>
  ))}
</select>
  </div>

  {/* Grupa */}
<div className="form-field" style={{ flexDirection: 'column' }}>
  <label htmlFor="tarifaID">Tarifa</label>
  <select name="tarifaID" id="tarifaID" defaultValue={tarife[0]?.id || ""}>
    {tarife.map(t => (
      <option key={t.id} value={t.id}>{t.nazivGrupe}</option>
    ))}
  </select>
</div>
<div className="form-field" style={{ flexDirection: 'column' }}>
  <label htmlFor="prodavnicaID">Prodavnica</label>
  <select name="prodavnicaID" id="prodavnicaID" defaultValue={prodavnice[0]?.id || ""}>
    {prodavnice.map(p => (
      <option key={p.id} value={p.id}>{p.naziv}</option>
    ))}
  </select>
</div>

</div>

      <div className="form-field">
        <label>
          <input type="checkbox" name="usluga" /> Usluga
        </label>
        <label>
          <input type="checkbox" name="neaktivna" /> Neaktivna
        </label>
      </div>

      <div className="modal-buttons">
        <button type="submit">Dodaj</button>
        <button type="button" onClick={closeModal}>Odustani</button>
      </div>

    </Form>
  </div>
)}
      

      {/* --- Table --- */}
      <table className="articles-table">
        <thead>
          <tr>
            <th>Naziv</th>
            <th>Šifra</th>
            <th>Tarifa</th>
            <th>Jedinica mere</th>
            
            <th>Cena</th>
            <th>Akcija</th>
          </tr>
        </thead>
        <tbody>
          {filteredData.map(a => (
            <tr key={a.id}>
              <td>{a.naziv}</td>
              <td>{a.sifraArtikla}</td>
              <td>{a.tarifa}</td>
              <td>{a.jedMere}</td>
              
              <td>{a.cena}</td>
              <td>
                <button onClick={() => handleDelete(a.id)}>Obriši</button>
                <button onClick={() => handleEdit(a)}>Izmeni</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}