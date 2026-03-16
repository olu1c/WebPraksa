export async function action({ request }) {
  const formData = Object.fromEntries(await request.formData());

const data = {
  id: formData.id ? parseInt(formData.id) : null,
  nazivArtikla: formData.nazivArtikla,
  sifraArtikla: formData.sifraArtikla,
  barkod: formData.barkod,
  tarifaID: parseInt(formData.tarifaID),
  jedMereID: parseInt(formData.jedMereID),
  grupaID: formData.grupaID ? parseInt(formData.grupaID) : null,
  prodavnicaID: formData.prodavnicaID, // ← ostavi kao string
  cena: parseFloat(formData.cena),
    kolicina: formData.kolicina ? parseFloat(formData.kolicina) : null,
  usluga: formData.usluga === "on",
  neaktivna: formData.neaktivna === "on",
};

  const method = data.id ? "PUT" : "POST";
  const url = data.id ? `http://localhost:8000/articles/${data.id}` : "http://localhost:8000/articles";

  const response = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!response.ok) throw new Error("Greška pri dodavanju/izmeni artikla");
   const article = await response.json(); // ovo vraća backend (db_article)

  return { success: true, article };
}