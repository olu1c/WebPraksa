import { redirect } from 'react-router-dom';
import { setToken } from '../AuthToken';

export async function action({ request }) {
  console.log("Action pozvan"); // <- vidi u konzoli

  const data = await request.formData();
  const loginData = {
    email: data.get("email"),
    password: data.get("password"),
  };
  console.log("Login data:", loginData);

  const response = await fetch("http://localhost:8000/loginData", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    
    body: JSON.stringify(loginData),
  });
  console.log("Response status:", response.status);

  if (!response.ok) {
    console.error("Login neuspešan, status:", response.status);
    throw new Error("Login neuspešan");
  }

  const resData = await response.json();
  console.log("Token primljen:", resData.access_token);

  setToken(resData.access_token);
  return redirect("/home");
}