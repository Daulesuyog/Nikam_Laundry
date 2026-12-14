import {useContext, useState} from "react";
import Scene from "./Scene.jsx";
import { AppContext } from "../Context/Appcontext.jsx";

export default function Login () {
    const {login} = useContext(AppContext);
const [pin, setPin] = useState("");
    const handleSubmit = (e) => {
        e.preventDefault();
        login(pin);
    }
    return (
        <form className="container py-4 text-center" style={{ maxWidth: 420 }} onSubmit={e => { e.preventDefault(); login(pin); }}>
    <h1 className="fw-bolder">निकम लॉन्ड्री</h1><Scene />
    <input className="form-control form-control-lg text-center my-3" type="password" aria-label="PIN" placeholder="PIN टाका" value={pin} onChange={e => setPin(e.target.value)} />
    <button className="btn btn-primary w-100" onClick={handleSubmit}>आत जा</button>
    </form>
    )
}