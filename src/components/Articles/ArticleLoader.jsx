export async function loader(){
  const response=await fetch('http://localhost:8000/articleDatas');
  if (!response.ok) {
    throw new Error(`Neuspešan zahtev: ${response.status} ${response.statusText}`);
}
     
    const resData=await response.json();
    return resData.articleData;
  
}

export const fetchTarife=async()=>{
  const res=await fetch('http://localhost:8000/tarife');
  return res.json();
};
export const fetchJedMere=async()=>{
  const res=await fetch('http://localhost:8000/jedinice-mere');
  return res.json();
};
export const fetchGrupe=async()=>
{
  const res=await fetch('http://localhost:8000/grupe');
  return res.json();
};
export const fetchPodgrupe = async () => {
  const res = await fetch("http://localhost:8000/podgrupe");
  return res.json();
};

export const fetchProdavnice = async () => {
  const res = await fetch("http://localhost:8000/prodavnice");
  return res.json();
};