import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

// Import des Pages :
import "./App.css";
import AppLayout from "./layouts/AppLayout";

import Login from "./pages/Login/Login";
import SignUp from "./pages/SignUp/SignUp";

import Main from "./pages/Main/Main";

import Transaction from "./pages/Account/Transaction/Transaction";

import Registers from "./pages/Filings/Registers/Registers";
import Urssaf from "./pages/Filings/Urssaf/Urssaf";

import SendInvoicing from "./pages/Invoicing/SendInvoicing/SendInvoicing";
import Quote from "./pages/Invoicing/Quote/Quote";
import Clients from "./pages/Invoicing/Clients/Clients";

import ReceivedInvoicing from "./pages/Expenses/ReceivedInvoices/ReceivedInvoices";
import ExpensesReports from "./pages/Expenses/ExpenseReports/ExpenseReports";
import Trips from "./pages/Expenses/Trips/Trips";

const App = () => {
  return (
    <>
      <Router>
        <Routes>
          {/* Pages sans Header ni Sidebar */}
          <Route path="/login" element={<Login />} />
          <Route path="/signUp" element={<SignUp />} />

          {/* Pages avec Header + Sidebar */}
          <Route element={<AppLayout />}>
            <Route path="/" element={<Main />} />

            <Route path="/account">
              {/* Une route index, n'a pas de path, parce qu'elle prend celui de son parent. */}
              <Route index element={<Navigate to="transaction" replace />} />
              {/* replace, remplace l'entrée actuelle, 
              /account disparaît de l'historique et le bouton Retour fonctionne normalement. */}
              <Route path="transaction" element={<Transaction />} />
            </Route>

            <Route path="/filings">
              <Route index element={<Navigate to="registers" replace />} />
              <Route path="registers" element={<Registers />} />
              <Route path="urssaf" element={<Urssaf />} />
            </Route>

            <Route path="/invoicing">
              <Route index element={<Navigate to="sendIndvoicing" replace />} />
              <Route path="sendInvoicing" element={<SendInvoicing />} />
              <Route path="quote" element={<Quote />} />
              <Route path="clients" element={<Clients />} />
            </Route>

            <Route path="/expenses">
              <Route
                index
                element={<Navigate to="recevedIndvoicing" replace />}
              />
              <Route path="recevedIndvoicing" element={<ReceivedInvoicing />} />
              <Route path="expensesReports" element={<ExpensesReports />} />
              <Route path="trips" element={<Trips />} />
            </Route>
          </Route>
        </Routes>
      </Router>
    </>
  );
};

export default App;
