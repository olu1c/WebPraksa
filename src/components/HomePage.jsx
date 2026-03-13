import React from 'react';
import { useLoaderData } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { getToken } from "./AuthToken";
import { Navigate } from "react-router-dom";
import {useState} from 'react';
import { useContext } from 'react';
import { ShopContext } from './ShopContext';




function StoreChart({ name, data }) {
  return (
    <div style={{ flex: 1, minWidth: 300, margin: '0 10px' }}>
      <h3 style={{ textAlign: 'center' }}>{name}</h3>
      <LineChart width={300} height={300} data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="sales" stroke="#8884d8" />
      </LineChart>
    </div>
  );
}

export default function HomePage() {
  //const shopDatas=useLoaderData(); //ucitavam podatke
  const{shops}=useContext(ShopContext);
const [selectedShop, setSelectedShop] = useState(shops[0]?.value || ""); 
 function handleChange(event){
    setSelectedShop(event.target.value);
  }

  return (
    <div>
      <h1 style={{ textAlign: 'center' }}>Grafikoni</h1>
      <label>Prodavnica:
        <select onChange={handleChange} value={selectedShop}>
          {shops.map(shop=>( //shopDatas
            <option key={shop.value}>{shop.label}</option>
          ))}
        </select>
      </label>
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '20px',
          flexWrap: 'wrap', // omogućava da se grafovi prelamaju na manjim ekranima
          marginTop: '2rem',
        }}
      >
     
        

      </div>
    </div>
  );
}
/*
export async function loader() {
  
  const response = await fetch('http://localhost:8000/shopDatas');

  if (!response.ok) {
    throw new Error(`Neuspešan zahtev: ${response.status} ${response.statusText}`);
  }

  const resData = await response.json();
  return resData.shopDatas; 
}
  */