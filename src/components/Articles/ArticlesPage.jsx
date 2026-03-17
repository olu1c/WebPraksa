import { useActionData, useLoaderData, Form } from 'react-router-dom';
import { useState, useEffect, useMemo, useContext } from 'react';
import { ShopContext } from '../ShopContext';
import { fetchTarife, fetchJedMere, fetchGrupe, fetchProdavnice } from './ArticleLoader.jsx';
import './ArticlesPage.css';

export default function ArticlesPage() {
  const articleDatas = useLoaderData();
  const [articles, setArticles] = useState([]);
  const { shops } = useContext(ShopContext);

  const [search, setSearch] = useState("");
  const [selectedShop, setSelectedShop] = useState(shops[0]?.value || "");
  const [showModal, setShowModal] = useState(false);
  const actionData = useActionData();
  const [tarife, setTarife] = useState([]);
  const [jedMere, setJedMere] = useState([]);
  const [grupe, setGrupe] = useState([]);
  const [prodavnice, setProdavnice] = useState([]);
  const[page,setPage]=useState(1);
  const[pageSize]=useState(10);
  const[totalPages,setTotalPages]=useState(1);

  useEffect(() => {
  async function loadArticles() {
    try {
      const params = new URLSearchParams({
        page,
        page_size: pageSize,
      });
      if (search) params.append("search", search);
      if (selectedShop) params.append("shop", selectedShop);

      const res = await fetch(`http://localhost:8000/articleDatas?${params}`);
      const data = await res.json();

      setArticles(data.data || []);
      setTotalPages(data.pagination?.total_pages || 1);

    } catch (err) {
      console.error(err);
    }
  }

  loadArticles();
}, [page, search, selectedShop]);
useEffect(() => {
  setPage(1);
}, [search, selectedShop]);

  const [formState, setFormState] = useState({
  id: null,
  sifraArtikla: "",
  barkod: "",
  nazivArtikla: "",
  tarifaID: "",
  jedMereID: "",
  grupaID: "",
  kolicina: "",
  prodavnicaID: "",
  cena: "",
  usluga: false,
  neaktivna: false,
});
  

  function handleEdit(article) {
  setFormState({
    id: article.id,
    sifraArtikla: article.sifraArtikla,
    barkod: article.barkod,
    nazivArtikla: article.naziv,
    tarifaID: article.tarifaID,
    kolicina: article.kolicina,
    jedMereID: article.jedMereID,
    grupaID: article.grupaID,
    prodavnicaID: article.prodavnicaID,
    cena: article.cena,
    usluga: Boolean(article.usluga),        // ← obavezno boolean
    neaktivna: Boolean(article.neaktivna),  // ← obavezno boolean
  });
  setShowModal(true);
}

function handleAdd() {
  setFormState({
    id: null,
    sifraArtikla: "",
    barkod: "",
    nazivArtikla: "",
    tarifaID: tarife[0]?.id || "",
    jedMereID: jedMere[0]?.id || "",
    grupaID: grupe[0]?.id || "",
    prodavnicaID: prodavnice[0]?.id || "",
    kolicina: "",
    cena: "",
    usluga: false,
    neaktivna: false,
  });
  setShowModal(true);
}





 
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

    const matchesShop =
      selectedShop ? Number(a.prodavnicaID) === Number(selectedShop) : true;

    return matchesSearch && matchesShop;

  });
}, [search, articles, selectedShop]);

 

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
  useEffect(() => {
  if (actionData?.success) {
    setShowModal(false);

    // funkcija koja mapira ID-jeve na nazive iz dropdown lista
    const mapArticleForTable = (article) => ({
      ...article,
      tarifa: tarife.find(t => t.id === Number(article.tarifaID))?.nazivGrupe || "",
      jedMere: jedMere.find(j => j.id === Number(article.jedMereID))?.naziv || "",
      grupa: grupe.find(g => g.id === Number(article.grupaID))?.naziv || "",
      prodavnica: prodavnice.find(p => p.id === Number(article.prodavnicaID))?.naziv || "",
      usluga: Boolean(article.usluga),
      neaktivna: Boolean(article.neaktivna),
    });

    if (formState.id) {
      // update artikla
      setArticles(prev =>
        prev.map(a =>
          a.id === formState.id ? mapArticleForTable(actionData.article) : a
        )
      );
    } else {
      // dodavanje novog artikla
      setArticles(prev => [...prev, mapArticleForTable(actionData.article)]);
    }

    // reset forme
    setFormState({
      id: null,
      sifraArtikla: "",
      barkod: "",
      nazivArtikla: "",
      tarifaID: tarife[0]?.id || "",
      jedMereID: jedMere[0]?.id || "",
      grupaID: grupe[0]?.id || "",
      prodavnicaID: prodavnice[0]?.id || "",
      cena: "",
      usluga: false,
      neaktivna: false,
    });
  }
}, [actionData]);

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
  <button onClick={handleAdd}>Dodaj Artikal</button>
  
</div>
<div className="shop-select-wrapper">
  <div className="shop-select-container">
    <label htmlFor="shop-select">Prodavnice:</label>
    <select
      id="shop-select"
      value={selectedShop}
      onChange={(e) => setSelectedShop(e.target.value)}
    >
      {shops.map((s) => (
        <option key={s.value} value={s.value}>
          {s.label}
        </option>
      ))}
    </select>
  </div>
</div>

      {/* --- Modal Form --- */}
  
  {showModal && (
  <div className="modal-overlay">
    
    <Form method="post">
  {formState.id && <input type="hidden" name="id" value={formState.id} />}
    <h1>{formState.id ? "Izmenite" : "Dodajte"} artikal</h1>
  {/* Naziv i Šifra/Barkod */}
  <div className="form-fields-container">
    <div className="form-field full-width">
      <label htmlFor="nazivArtikla">Naziv</label>
      <input
        name="nazivArtikla"
        value={formState.nazivArtikla}
        onChange={e => setFormState(prev => ({ ...prev, nazivArtikla: e.target.value }))}
      />
    </div>

    <div className="form-field">
      <div>
        <label htmlFor="sifraArtikla">Šifra artikla</label>
        <input
          name="sifraArtikla"
          value={formState.sifraArtikla}
          onChange={e => setFormState(prev => ({ ...prev, sifraArtikla: e.target.value }))}
        />
      </div>
      <div>
        <label htmlFor="barkod">Barkod</label>
        <input
          name="barkod"
          value={formState.barkod}
          onChange={e => setFormState(prev => ({ ...prev, barkod: e.target.value }))}
        />
      </div>
    </div>

    {/* Tri kolone: Cena, Jedinica mere, Tarifa */}
    <div className="three-cols">
      <div className="form-field">
        <label htmlFor="cena">Cena</label>
        <input
          type="number"
          name="cena"
          value={formState.cena}
          onChange={e => setFormState(prev => ({ ...prev, cena: e.target.value }))}
        />
      </div>

      <div className="form-field">
        <label htmlFor="jedMereID">Jedinica mere</label>
        <select
          name="jedMereID"
          value={formState.jedMereID}
          onChange={e => setFormState(prev => ({ ...prev, jedMereID: parseInt(e.target.value) }))}
        >
          {jedMere.map(j => (
            <option key={j.id} value={j.id}>{j.naziv}</option>
          ))}
        </select>
      </div>

      <div className="form-field">
        <label htmlFor="tarifaID">Tarifa</label>
        <select
          name="tarifaID"
          value={formState.tarifaID}
          onChange={e => setFormState(prev => ({ ...prev, tarifaID: parseInt(e.target.value) }))}
        >
          {tarife.map(t => (
            <option key={t.id} value={t.id}>{t.nazivGrupe}</option>
          ))}
        </select>
      </div>
    </div>

    {/* Prodavnica + Količina (dve kolone) */}
    <div className="form-field shop-quantity-row">
      <div>
        <label htmlFor="prodavnicaID">Prodavnica</label>
        <select
          name="prodavnicaID"
          value={formState.prodavnicaID}
          onChange={e => setFormState(prev => ({ ...prev, prodavnicaID: parseInt(e.target.value) }))}
        >
          {prodavnice.map(p => (
            <option key={p.id} value={p.id}>{p.naziv}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="kolicina">Količina</label>
        <input
          name="kolicina"
          value={formState.kolicina || ""}
          onChange={e => setFormState(prev => ({ ...prev, kolicina: e.target.value }))}
        />
      </div>
    </div>

    {/* Checkbox polja */}
    <div className="form-field full-width">
      <label>
        <input
          type="checkbox"
          name="usluga"
          checked={formState.usluga}
          onChange={e => setFormState(prev => ({ ...prev, usluga: e.target.checked }))}
        /> Usluga
      </label>
      <label>
        <input
          type="checkbox"
          name="neaktivna"
          checked={formState.neaktivna}
          onChange={e => setFormState(prev => ({ ...prev, neaktivna: e.target.checked }))}
        /> Neaktivna
      </label>
    </div>
  </div>

  {/* Dugmad */}
  <div className="modal-buttons">
    <button type="submit">{formState.id ? "Izmeni" : "Dodaj"}</button>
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
              <td >
                <button className="delete-btn" onClick={() => handleDelete(a.id)}>Obriši</button>
                <button className="edit-btn" onClick={()=> handleEdit(a)} >Izmeni</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="pagination">
  <button
    disabled={page === 1}
    onClick={() => setPage(prev => prev - 1)}
  >
    Prethodna
  </button>

  <span>Strana {page} / {totalPages}</span>

  <button
    disabled={page === totalPages}
    onClick={() => setPage(prev => prev + 1)}
  >
    Sledeća
  </button>
</div>
    </div>
  );
}