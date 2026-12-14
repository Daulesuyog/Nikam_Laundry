import { useContext} from "react";
import { AppContext } from "../Context/Appcontext.jsx";
import {STATUS, STATUS_LABEL} from "../appstate.js";
export default function Board () {
    const {api,data, setStatus, setBill} = useContext(AppContext);
      return <div className="row g-2">{STATUS.map((s, n) => <div key={s} className="col-6 col-lg-3">
    <h2 className="h4 fw-bold">{STATUS_LABEL[s]}</h2>
    {data.orders.filter(o => o.status === s).map(o => <div key={o.id} className="ticket">
      <b>#{o.id} {o.customer}</b>
      <div>{o.items.map(i => `${i.label} ${i.qty}`).join(', ')}</div>
      <div>₹{o.total}</div>
      {STATUS[n + 1] && <button className="btn btn-primary w-100 mb-1" onClick={() => setStatus(o.id, STATUS[n + 1])}>{STATUS_LABEL[STATUS[n + 1]]}</button>}
      <button className="btn btn-link p-0" onClick={() => setBill(o)}>बिल बघा</button>
    </div>)}
  </div>)}</div>;


}