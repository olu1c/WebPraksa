import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import './MainNavigation.css';
import { removeToken } from "./AuthToken";

export default function MainNavigation() {
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  // Kada korisnik klikne logout
  function handleLogoutClick() {
    setShowModal(true); // prikaži modal
  }

  // Potvrdi logout
  function confirmLogout() {
    removeToken();
    console.log("Token uklonjen");
    setShowModal(false);
    navigate('/'); // redirect na login
  }

  // Otkaži logout
  function cancelLogout() {
    console.log("Logout otkazan");
    setShowModal(false);
  }

  return (
    <header className="main-header">
      <nav className="nav-bar">
        <div className="nav-left">
          <NavLink to="/home" className="nav-link" end>PortalKasa</NavLink>
          <NavLink to="/home/articles" className="nav-link">Artikli</NavLink>
        </div>
        <div className="nav-right">
          <button className="nav-link" onClick={handleLogoutClick}>Odjavite se</button>
        </div>
      </nav>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <p>Da li ste sigurni da želite da se odjavite?</p>
            <div className="modal-buttons">
              <button onClick={confirmLogout}>Da</button>
              <button onClick={cancelLogout}>Ne</button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}