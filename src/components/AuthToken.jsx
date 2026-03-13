import {jwtDecode} from 'jwt-decode';
export function setToken(token) {
  console.log("Token setuje se u localStorage:", token); // <- dodaj log da vidiš
  localStorage.setItem("token", token);
}

export function getToken() {
  return localStorage.getItem("token");
}

export function removeToken() {
  localStorage.removeItem("token");
}

export function isLoggedIn(){
  const token=getToken();
  return !!token;
}

export default function getAuthToken(){
  const token=localStorage.getItem('token');
  return token;
}

export const isTokenValid=()=>{
  const token=getAuthToken();
  if(!token){
    return false;
  }
  try{
    const decodeToken=jwtDecode(token);
    const currentTime=Date.now()/1000;
    
    if(decodeToken.exp < currentTime){
      console.log('Sesija istekla');
      removeToken();
      return false;

    }
    return true;
  }catch(error){
    console.error('Greska sa tokenom:',error);
    removeToken();
    return false;
  }
};