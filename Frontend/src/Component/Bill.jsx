
export default function Bill({order}){
   return <div className="bill">
    <h3 className="text-center">निकम लॉन्ड्री</h3>
    <p>बिल #{order.id}<br />{order.customer} {order.phone}<br />{new Date(order.created_at).toLocaleString('en-IN')}</p>
    <table className="w-100"><tbody>{order.items.map(i => <tr key={i.item}><td>{i.label}</td><td>{i.qty} × ₹{i.price}</td><td className="text-end">₹{i.qty * i.price}</td></tr>)}</tbody></table>
    <h4 className="text-end">एकूण ₹{order.total}</h4><p className="text-center">धन्यवाद!</p>
  </div>;
}