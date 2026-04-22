export default function InvoiceForm({
  formData,
  setFormData,
  addItem,
  removeItem,
  updateItem,
  grandTotal,
  onPreview,
}) {
  const fmt = (n) =>
    Number(n).toLocaleString("en-NG", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const set = (field) => (e) =>
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));

  return (
    <div className="form-layout">
      {/* Auto fields banner */}
      <div className="auto-banner">
        <div className="auto-field">
          <span className="auto-label">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            Date
          </span>
          <span className="auto-value">{formData.date}</span>
        </div>
        <div className="auto-divider" />
        <div className="auto-field">
          <span className="auto-label">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            Time
          </span>
          <span className="auto-value">{formData.time}</span>
        </div>
        <div className="auto-divider" />
        <div className="auto-field">
          <span className="auto-label">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
            Invoice No
          </span>
          <span className="auto-value">{formData.invoiceNo}</span>
        </div>
        <span className="auto-badge">Auto-generated</span>
      </div>

      <div className="form-grid">
        {/* Client Info */}
        <section className="form-section">
          <h2 className="section-title">
            <span className="section-num">01</span>
            Client Information
          </h2>
          <div className="field-group">
            <label className="field-label">Bill To — Client Name *</label>
            <input
              className="field-input"
              type="text"
              placeholder="e.g. Kuteyi Ayobami Toluwalashe"
              value={formData.billTo}
              onChange={set("billTo")}
            />
          </div>
          <div className="field-group">
            <label className="field-label">Project Description</label>
            <input
              className="field-input"
              type="text"
              placeholder="e.g. Professional Smart Home Installation..."
              value={formData.projectDescription}
              onChange={set("projectDescription")}
            />
          </div>
        </section>

        {/* Line Items */}
        <section className="form-section">
          <h2 className="section-title">
            <span className="section-num">02</span>
            Line Items
          </h2>
          <div className="items-header">
            <span className="col-desc">Description</span>
            <span className="col-qty">Qty</span>
            <span className="col-rate">Rate (₦)</span>
            <span className="col-total">Total (₦)</span>
            <span className="col-action" />
          </div>
          {formData.items.map((item, idx) => (
            <div className="item-row" key={item.id}>
              <input
                className="field-input col-desc"
                type="text"
                placeholder={`Item ${idx + 1}`}
                value={item.description}
                onChange={(e) => updateItem(item.id, "description", e.target.value)}
              />
              <input
                className="field-input col-qty"
                type="number"
                min="1"
                value={item.qty}
                onChange={(e) => updateItem(item.id, "qty", e.target.value)}
              />
              <input
                className="field-input col-rate"
                type="number"
                min="0"
                placeholder="0"
                value={item.rate}
                onChange={(e) => updateItem(item.id, "rate", e.target.value)}
              />
              <div className="col-total item-total">
                ₦{fmt(Number(item.qty) * Number(item.rate))}
              </div>
              <button
                className="btn-remove"
                onClick={() => removeItem(item.id)}
                disabled={formData.items.length === 1}
                title="Remove item"
              >
                ×
              </button>
            </div>
          ))}
          <button className="btn-add-item" onClick={addItem}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Add Line Item
          </button>
          <div className="total-row">
            <span>Grand Total</span>
            <span className="grand-total">₦{fmt(grandTotal)}</span>
          </div>
        </section>

        {/* Payment Info */}
        <section className="form-section">
          <h2 className="section-title">
            <span className="section-num">03</span>
            Payment Details
          </h2>
          <div className="field-row">
            <div className="field-group">
              <label className="field-label">Bank Name</label>
              <input
                className="field-input"
                type="text"
                value={formData.bankName}
                onChange={set("bankName")}
              />
            </div>
            <div className="field-group">
              <label className="field-label">Account Number</label>
              <input
                className="field-input"
                type="text"
                value={formData.accountNumber}
                onChange={set("accountNumber")}
              />
            </div>
          </div>
          <div className="field-group">
            <label className="field-label">Account Name</label>
            <input
              className="field-input"
              type="text"
              value={formData.accountName}
              onChange={set("accountName")}
            />
          </div>
        </section>
      </div>

      <div className="form-footer">
        <button className="btn-preview" onClick={onPreview}>
          Preview Invoice
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </button>
      </div>
    </div>
  );
}
