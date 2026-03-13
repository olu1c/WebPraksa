import './LoginPage.css';

import { Form } from 'react-router-dom';
export default function LoginPage() {


    return (
        <Form method="post" className="form">
  <h1>Prijavite se</h1>
  <div>
    <label>Email:</label>
    <input type="email" name="email" required  />
  </div>
  <div>
    <label>Password:</label>
    <input type="password" name="password" required minLength={3}/>
  </div>
  <button type="submit">Prijava</button>
</Form>
    );
}
