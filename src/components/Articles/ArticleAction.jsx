export async function action({ request }) {
  const formData = Object.fromEntries(await request.formData());

  const data = {
    id: formData.id ? parseInt(formData.id) : null,
    nazivArtikla: formData.nazivArtikla || "",
    sifraArtikla: formData.sifraArtikla || "",
    barkod: formData.barkod || "",
    tarifaID: parseInt(formData.tarifaID),
    jedMereID: parseInt(formData.jedMereID),
    cena: parseFloat(formData.cena),
    grupaID: formData.grupaID ? parseInt(formData.grupaID) : null,
    prodavnicaID: formData.prodavnicaID || prodavnice[0].id, // ← obavezno dodati    usluga: formData.usluga === 'on',
    neaktivna: formData.neaktivna === 'on',
  };


  const response = await fetch('http://localhost:8000/articles', {
    method: 'POST',
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!response.ok) throw new Error("Greška pri dodavanju/izmeni artikla");

  return await response.json();
}