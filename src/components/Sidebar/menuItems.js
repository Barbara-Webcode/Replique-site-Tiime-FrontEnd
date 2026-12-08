const menuItems = [
  // Les routes sont identiques à App.jsx
  {
    label: "Comptes",
    children: [{ label: "Transaction", to: "/account/transaction" }],
  },
  {
    label: "Déclaration",
    children: [
      { label: "Registres", to: "/filings/registers" },
      { label: "URSSAF", to: "/filings/urssaf" },
    ],
  },
  {
    label: "Facturation",
    children: [
      { label: "Factures envoyées", to: "/invoicing/sendInvoicing" },
      { label: "Devis", to: "/invoicing/quote" },
      { label: "Clients", to: "/invoicing/clients" },
    ],
  },
  {
    label: "Dépenses",
    children: [
      { label: "Factures recues", to: "/expenses/receivedInvoices" },
      { label: "Notes de frais", to: "/expenses/expensesReports" },
      { label: "Trajets", to: "/expenses/trips" },
    ],
  },
];

export default menuItems;
