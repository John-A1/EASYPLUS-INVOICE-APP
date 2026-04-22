import { forwardRef } from "react";

const InvoicePreview = forwardRef(function InvoicePreview({ formData, grandTotal }, ref) {
  const fmt = (n) =>
    Number(n).toLocaleString("en-NG", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <div ref={ref} className="invoice-doc">
      {/* Header */}
      <div className="inv-header">
        <div className="inv-brand">
          <div className="inv-logo">
            <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" width="48" height="48">
              <rect x="2" y="2" width="20" height="20" rx="3" fill="#FF6B00"/>
              <rect x="26" y="2" width="20" height="20" rx="3" fill="#FF6B00" opacity="0.5"/>
              <rect x="2" y="26" width="20" height="20" rx="3" fill="#FF6B00" opacity="0.5"/>
              <rect x="26" y="26" width="20" height="20" rx="3" fill="#FF6B00"/>
            </svg>
          </div>
          <div>
            <div className="inv-company-name">EASYPLUS SMART HOMES</div>
            <div className="inv-company-addr">Ishaga, Lagos, Nigeria</div>
            <div className="inv-company-services">CCTV • Smart Cinema • WiFi Systems</div>
          </div>
        </div>
        <div className="inv-title-badge">INVOICE</div>
      </div>

      {/* Bill To + Meta */}
      <div className="inv-meta-row">
        <div className="inv-bill-to">
          <div className="inv-meta-label">BILL TO:</div>
          <div className="inv-client-name">{formData.billTo || "—"}</div>
          {formData.projectDescription && (
            <div className="inv-desc">Description: {formData.projectDescription}</div>
          )}
        </div>
        <div className="inv-meta-box">
          <div className="inv-meta-item">
            <span className="inv-meta-key">Date:</span>
            <span className="inv-meta-val">{formData.date}</span>
          </div>
          <div className="inv-meta-item">
            <span className="inv-meta-key">Time:</span>
            <span className="inv-meta-val">{formData.time}</span>
          </div>
          <div className="inv-meta-item">
            <span className="inv-meta-key">Invoice No:</span>
            <span className="inv-meta-val">{formData.invoiceNo}</span>
          </div>
        </div>
      </div>

      {/* Items Table */}
      <table className="inv-table">
        <thead>
          <tr>
            <th className="th-desc">Item / Description</th>
            <th className="th-qty">Qty</th>
            <th className="th-rate">Rate (₦)</th>
            <th className="th-total">Total (₦)</th>
          </tr>
        </thead>
        <tbody>
          {formData.items.map((item) => (
            <tr key={item.id} className="inv-row">
              <td className="td-desc">{item.description || "—"}</td>
              <td className="td-qty">{item.qty}</td>
              <td className="td-rate">{fmt(item.rate)}</td>
              <td className="td-total">{fmt(Number(item.qty) * Number(item.rate))}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Grand Total */}
      <div className="inv-grand-total-row">
        <div className="inv-grand-label">Grand Total:</div>
        <div className="inv-grand-amount">₦ {fmt(grandTotal)}</div>
      </div>

      {/* Payment */}
      <div className="inv-payment">
        <div className="inv-payment-title">PAYMENT DETAILS</div>
        <div className="inv-payment-grid">
          <div className="inv-pay-item">
            <span className="inv-pay-key">Bank Name:</span>
            <span className="inv-pay-val">{formData.bankName}</span>
          </div>
          <div className="inv-pay-item">
            <span className="inv-pay-key">Account Name:</span>
            <span className="inv-pay-val">{formData.accountName}</span>
          </div>
          <div className="inv-pay-item">
            <span className="inv-pay-key">Account Number:</span>
            <span className="inv-pay-val">{formData.accountNumber}</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="inv-footer">
        <div className="inv-footer-text">Thank you for your patronage!</div>
        <div className="inv-footer-tagline">Quality Security Solutions for Smart Living</div>
      </div>
    </div>
  );
});

export default InvoicePreview;
