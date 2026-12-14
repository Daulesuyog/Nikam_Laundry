import { AppContext } from "../Context/Appcontext";
import { useContext } from "react";
export default function NewOrder() {
  const { data, draft, setDraft, saveOrder, speak } = useContext(AppContext);
  const total = data.rates.reduce((s, r) => s + r.price * (draft.qty[r.item] || 0), 0);
  const setQty = (item, n) => setDraft({ ...draft, qty: { ...draft.qty, [item]: Math.max(0, n) } });
  const listen = () => {
    const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Speech) { const t = prompt('ऑर्डर टाइप करा'); if (t) speak(t); return; }
    const rec = new Speech();
    rec.lang = 'mr-IN';
    rec.onresult = e => speak(e.results[0][0].transcript);
    rec.start();
  };
  return <div className="panel">
    <button className="btn btn-warning w-100 mb-3" onClick={listen}>🎤 बोलून ऑर्डर भरा</button>
    {['customer', 'phone'].map(k => <input key={k} className="form-control form-control-lg mb-2" placeholder={k === 'customer' ? 'ग्राहकाचे नाव' : 'फोन नंबर'}
      value={draft[k]} onChange={e => setDraft({ ...draft, [k]: e.target.value })} />)}
    {data.rates.map(r => <div key={r.item} className="d-flex align-items-center gap-2 my-2">
      <b className="flex-grow-1">{r.label} ₹{r.price}</b>
      <button className="btn btn-outline-primary px-4" onClick={() => setQty(r.item, draft.qty[r.item] - 1)}>−</button>
      <input className="form-control text-center" style={{ width: 80 }} type="number" aria-label={r.label} value={draft.qty[r.item]} onChange={e => setQty(r.item, +e.target.value)} />
      <button className="btn btn-primary px-4" onClick={() => setQty(r.item, draft.qty[r.item] + 1)}>+</button>
    </div>)}
    <h2 className="text-end fw-bolder">एकूण ₹{total}</h2>
    <button className="btn btn-success w-100" onClick={saveOrder}>ऑर्डर सेव्ह करा</button>
  </div>;
}