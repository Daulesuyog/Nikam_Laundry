import {useState,useEffect} from "react";
import {io} from "socket.io-client";
import {EMPTY_DATA, EMPTY_ORDER} from "../appstate.js";
import { AppContext } from "../Context/Appcontext.jsx";
import axios from "axios";


export function AppState ({children}) {
    const url = import.meta.env.VITE_API_URL;
    
    const [token, setToken] = useState(sessionStorage.getItem("token"));
    const [data, setData] = useState(EMPTY_DATA);
    const [draft, setDraft] = useState(EMPTY_ORDER);
    const [bill, setBill] = useState(null);
    const [error, setError] = useState('');

    const api = async () => {
    try {
        const response = await axios.get(`${url}/data`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        console.log("PostgreSQL Rates:", response.data.rates);

        setData(response.data);

    } catch (error) {
        console.log("Fetch Data Error:", error.response?.data || error.message);
        setError("Failed to fetch data");
    }
};
    
useEffect(() => {
    if (!token) return;

    // Fetch initial data from PostgreSQL
    api();

    const socket = io(url.replace("/api", ""), {
        auth: { token }
    });

    socket.on("connect", () => {
        console.log("Connected to socket:", socket.id);
    });

    // Refresh data whenever backend data changes
    socket.on("changed", () => {
        api();
    });

    socket.on("connect_error", (error) => {
        console.log("Socket Error:", error.message);
    });

    return () => {
        socket.disconnect();
    };

}, [token]);


    const login = async(pin) => {
        const api = await axios.post(`${url}/login`, {pin});
        if(api.data.token){
            sessionStorage.setItem("token", api.data.token);
setToken(api.data.token);
        };
    };

  
const saveOrder = async () => {
    try {
        const response = await axios.post(
            `${url}/order`,
            draft,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        if (response.data.id) {
    setDraft(EMPTY_ORDER);
    setBill(response.data);
}
    } catch (error) {
        console.log("Save order error:", error.response?.data || error.message);
    }
};


const speak = async (text) => {
    try {
        const response = await axios.post(
            `${url}/ai/parse`,
            { text },
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const result = response.data;

        setDraft(prev => ({
            ...prev,
            customer: result.customer,
            qty: {
                shirt: result.shirt,
                pant: result.pant
            }
        }));

    } catch (error) {
        console.log("Speak error:", error.response?.data || error.message);
    }
};

const setStatus = async (id, status) => {
    await axios.patch(
        `${url}/order/${id}/status`,
        { status },
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );
};

const setRate = async (item, rate) => {
    await axios.patch(
        `${url}/rate/${item}`,
        { rate },
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );
};

    return (
        <AppContext.Provider value = {{
            token,
            api,
            data,
            draft,
            setDraft,
            bill,
            setBill,
            error,
            login,
            saveOrder,
            speak,
            setStatus,
            setRate
        }}>
            {children}
        </AppContext.Provider>
    );
}

export default AppState;