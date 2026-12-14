import {useContext, useState} from "react";
import { AppContext } from "./Context/Appcontext.jsx";
import Login from "./Component/login.jsx";
import NewOrder from "./Component/Neworder.jsx";
import Board from "./Component/Board.jsx"
import Bill from "./Component/Bill.jsx"

export default function App() {
  const {token, api, data, bill, setBill, error, setRate} = useContext(AppContext);

  const [tab, setTab] = useState("new");
 return (
    <>
      {/* Show Error */}
      {error && (
        <div className="alert alert-danger m-2">
          {error}
        </div>
      )}

      {/* If not logged in */}
      {!token ? (
        <Login />
      ) : (

        <div className="screen">

          {/* Header */}
          <header className="top p-3">
            <b>निकम लॉन्ड्री</b> | आज {data.stats?.count || 0} ऑर्डर,
            ₹{data.stats?.amount || 0}
          </header>

          <div className="container py-3">

            {/* Navigation Tabs */}
            <div className="d-flex gap-2 mb-3">

              <button
                className={`btn flex-fill ${tab === "new" ? "btn-primary" : "btn-light"}`}
                onClick={() => setTab("new")}
              >
                नवी ऑर्डर
              </button>

              <button
                className={`btn flex-fill ${tab === "board" ? "btn-primary" : "btn-light"}`}
                onClick={() => setTab("board")}
              >
                काम
              </button>

              <button
                className={`btn flex-fill ${tab === "rates" ? "btn-primary" : "btn-light"}`}
                onClick={() => setTab("rates")}
              >
                दर
              </button>

            </div>

            {/* Bill Message */}
            {bill && (
              <div className="alert alert-success">

                बिल #{bill.id}: ₹{bill.total}

                <button
                  className="btn btn-success mx-2"
                  onClick={() => window.print()}
                >
                  प्रिंट करा
                </button>

                <button
                  className="btn btn-light"
                  onClick={() => setBill(null)}
                >
                  बंद करा
                </button>

              </div>
            )}

            {/* New Order */}
            {tab === "new" && <NewOrder />}

            {/* Order Board */}
            {tab === "board" && <Board />}

            {/* Rates */}
            {tab === "rates" && (
              <div className="panel">

                {data.rates?.map((rate) => (

                  <label key={rate.item} className="d-block mb-3">

                    {rate.label} दर (₹)

                    <input
                      className="form-control form-control-lg"
                      type="number"
                      min="0"
                      defaultValue={rate.price}
                      onBlur={(e) => {
                        if (e.target.value !== "") {
                          setRate(rate.item, Number(e.target.value));
                        }
                      }}
                    />

                  </label>

                ))}

              </div>
            )}

          </div>

        </div>
      )}

      {/* Bill Print */}
      {token && bill && <Bill order={bill} />}

    </>
  );
}
