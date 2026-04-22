import { useState, useRef, useCallback } from "react";
import InvoiceForm from "./components/InvoiceForm";
import InvoicePreview from "./components/InvoicePreview";
import "./App.css";

function generateInvoiceNumber() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const seq = String(Math.floor(Math.random() * 90) + 10);
  return `EPSH/${now.getFullYear()}/${month}-${seq}`;
}

function formatTime(date) {
  return (
    date.toLocaleTimeString("en-NG", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
      timeZone: "Africa/Lagos",
    }) + " WAT"
  );
}

function formatDate(date) {
  return date.toLocaleDateString("en-NG", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "Africa/Lagos",
  });
}

const defaultItems = [
  { id: 1, description: "Wi-Fi Rechargeable Camera 4G", qty: 1, rate: 100000 },
];

export default function App() {
  const now = new Date();
  const invoiceRef = useRef(null);
  const [activeTab, setActiveTab] = useState("form");

  const [formData, setFormData] = useState({
    billTo: "",
    projectDescription: "Professional Smart Home Installation and Security Setup",
    date: formatDate(now),
    time: formatTime(now),
    invoiceNo: generateInvoiceNumber(),
    items: defaultItems,
    bankName: "OPay",
    accountName: "Ezekiel aduragbemi afolayan",
    accountNumber: "7066532765",
  });

  const addItem = () => {
    setFormData((prev) => ({
      ...prev,
      items: [
        ...prev.items,
        { id: Date.now(), description: "", qty: 1, rate: 0 },
      ],
    }));
  };

  const removeItem = (id) => {
    setFormData((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item.id !== id),
    }));
  };

  const updateItem = (id, field, value) => {
    setFormData((prev) => ({
      ...prev,
      items: prev.items.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    }));
  };

  const grandTotal = formData.items.reduce(
    (sum, item) => sum + Number(item.qty) * Number(item.rate),
    0
  );

  const downloadPDF = useCallback(async () => {
    const { default: html2pdf } = await import("html2pdf.js");
    const element = invoiceRef.current;
    const opt = {
      margin: 0,
      filename: `Invoice-${formData.invoiceNo.replace(/\//g, "-")}.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
    };
    html2pdf().set(opt).from(element).save();
  }, [formData.invoiceNo]);

  const downloadImage = useCallback(async () => {
    const html2canvas = (await import("html2canvas")).default;
    const canvas = await html2canvas(invoiceRef.current, {
      scale: 2,
      useCORS: true,
      backgroundColor: "#ffffff",
    });
    const link = document.createElement("a");
    link.download = `Invoice-${formData.invoiceNo.replace(/\//g, "-")}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  }, [formData.invoiceNo]);

  const refreshInvoice = () => {
    const now = new Date();
    setFormData((prev) => ({
      ...prev,
      date: formatDate(now),
      time: formatTime(now),
      invoiceNo: generateInvoiceNumber(),
    }));
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-brand">
          <div className="brand-icon">
            <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="4" y="4" width="14" height="14" rx="2" fill="#FF6B00" />
              <rect x="22" y="4" width="14" height="14" rx="2" fill="#FF6B00" opacity="0.5" />
              <rect x="4" y="22" width="14" height="14" rx="2" fill="#FF6B00" opacity="0.5" />
              <rect x="22" y="22" width="14" height="14" rx="2" fill="#FF6B00" />
            </svg>
          </div>
          <div>
            <h1 className="brand-name">EASYPLUS SMART HOMES</h1>
            <span className="brand-sub">Invoice Generator</span>
          </div>
        </div>
        <button className="btn-ghost" onClick={refreshInvoice}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="23 4 23 10 17 10" />
            <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
          </svg>
          New Invoice
        </button>
      </header>

      <div className="app-tabs">
        <button className={`tab ${activeTab === "form" ? "active" : ""}`} onClick={() => setActiveTab("form")}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
          </svg>
          Edit Invoice
        </button>
        <button className={`tab ${activeTab === "preview" ? "active" : ""}`} onClick={() => setActiveTab("preview")}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
          Preview & Export
        </button>
      </div>

      <main className="app-main">
        {activeTab === "form" ? (
          <InvoiceForm
            formData={formData}
            setFormData={setFormData}
            addItem={addItem}
            removeItem={removeItem}
            updateItem={updateItem}
            grandTotal={grandTotal}
            onPreview={() => setActiveTab("preview")}
          />
        ) : (
          <div className="preview-container">
            <div className="preview-toolbar">
              <button className="btn-secondary" onClick={() => setActiveTab("form")}>
                ← Back to Edit
              </button>
              <div className="export-buttons">
                <button className="btn-export" onClick={downloadImage}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <polyline points="21 15 16 10 5 21" />
                  </svg>
                  Save as Image
                </button>
                <button className="btn-primary" onClick={downloadPDF}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="12" y1="18" x2="12" y2="12" />
                    <line x1="9" y1="15" x2="15" y2="15" />
                  </svg>
                  Download PDF
                </button>
              </div>
            </div>
            <div className="invoice-wrapper">
              <InvoicePreview ref={invoiceRef} formData={formData} grandTotal={grandTotal} />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
