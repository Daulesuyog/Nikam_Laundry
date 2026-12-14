export  const STATUS = [
    "received",
    "pressing",
    "ready",
    "delivered",
];

export const STATUS_LABEL = {
    received: "आले",
    pressing: "इस्त्री चालू",
    ready: "तयार",
    delivered: "दिले",
};

export const EMPTY_ORDER = {
    customer: "",
    phone: "",
    qty:{shirt:0, pant:0}
};

export const EMPTY_DATA = {
    rates:[],
    orders:[],
    stats:{count:0, amount:0}
}