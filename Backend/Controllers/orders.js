import db from "../Model/Nikam.js";
const today = "(now() AT TIME ZONE 'Asia/Kolkata')::date";
const day = "(o.created_at AT TIME ZONE 'Asia/Kolkata')::date";


export async function getData(req, res) {
    try {
        const rates = await db.query(
            "SELECT * FROM rates ORDER BY item DESC"
        );

        const orders = await db.query(`
            SELECT o.*,
                   json_agg(
                       json_build_object(
                           'item', i.item,
                           'label', r.label,
                           'qty', i.qty,
                           'price', i.price
                       )
                   ) AS items
            FROM orders o
            JOIN order_items i ON o.id = i.order_id
            JOIN rates r ON i.item = r.item
            WHERE o.status != 'delivered'
               OR (o.created_at AT TIME ZONE 'Asia/Kolkata')::date =
                  (now() AT TIME ZONE 'Asia/Kolkata')::date
            GROUP BY o.id
            ORDER BY o.id
        `);

        const stats = await db.query(`
            SELECT COUNT(*) AS count,
                   COALESCE(SUM(total), 0) AS amount
            FROM orders o
            WHERE (o.created_at AT TIME ZONE 'Asia/Kolkata')::date =
                  (now() AT TIME ZONE 'Asia/Kolkata')::date
        `);

        return res.json({
            rates: rates.rows,
            orders: orders.rows,
            stats: stats.rows[0]
        });

    } catch (error) {
        console.error("GetData Error:", error);
        return res.status(500).json({
            error: "Failed to fetch data"
        });
    }
}


export const createOrder = async (req, res) => {
  const { customer, phone, qty = {} } = req.body;
  const rates = (await db.query("select * from rates")).rows;
  const items = rates
    .map((rate) => ({ ...rate, qty: Number(qty[rate.item] || 0) }))
    .filter((item) => item.qty !== 0);
  if (
    !customer?.trim() ||
    !items.length ||
    items.some(
      (item) => !Number.isInteger(item.qty) || item.qty < 0 || item.qty > 500,
    )
  ) {
    return res.status(400).json({ error: "नाव आणि कपड्यांची संख्या भरा" });
  }

  const total = items.reduce((sum, item) => sum + item.qty * item.price, 0);
  const client = await db.connect();
  try {
    await client.query("BEGIN");
    const {
      rows: [order],
    } = await client.query(
      "INSERT INTO orders(customer,phone,total) VALUES($1,$2,$3) RETURNING *",
      [customer.trim(), phone, total],
    );
    for (const i of items)
      await client.query("INSERT INTO order_items VALUES($1,$2,$3,$4)", [
        order.id,
        i.item,
        i.qty,
        i.price,
      ]);
    await client.query("COMMIT");
    req.app.get("io").emit("changed");
    res.json({ ...order, items });
  } catch (e) {
    await client.query("ROLLBACK");
    throw e;
  } finally {
    client.release();
  }
};

export async function setStatus(req, res) {
  await db.query('UPDATE orders SET status=$1 WHERE id=$2', [req.body.status, req.params.id]);
  req.app.get('io').emit('changed');
  res.json({ ok: true });
}
export async function setRate(req, res) {
  await db.query('UPDATE rates SET price=$1 WHERE item=$2', [req.body.price, req.params.item]);
  req.app.get('io').emit('changed');
  res.json({ ok: true });
}