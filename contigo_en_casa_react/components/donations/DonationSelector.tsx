"use client";
import { useMemo, useState } from "react";
const presetAmounts = [250, 500, 1000];
export default function DonationSelector() {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(500); const [customAmount, setCustomAmount] = useState("");
  const amount = useMemo(() => { if (customAmount.trim()) { const value = Number(customAmount); return Number.isFinite(value) && value > 0 ? value : null; } return selectedAmount; }, [customAmount, selectedAmount]);
  const formattedAmount = amount === null ? "" : new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 }).format(amount);
  return <section className="card border-0 shadow-lg p-4 p-md-5 rounded-4 bg-white"><h2 className="fw-bold text-center mb-3 h3">Elige un monto de referencia</h2><p className="text-muted text-center mb-4">Selecciona una cantidad para expresar cuánto te gustaría aportar.</p>
    <div className="row g-3 mb-4">{presetAmounts.map((value) => <div className="col-4" key={value}><button type="button" className={`btn w-100 py-3 fw-bold rounded-3 ${selectedAmount === value && !customAmount ? "btn-primary" : "btn-outline-primary"}`} aria-pressed={selectedAmount === value && !customAmount} onClick={() => { setSelectedAmount(value); setCustomAmount(""); }}>{value.toLocaleString("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 })}</button></div>)}</div>
    <div className="mb-4"><label htmlFor="custom-donation" className="form-label fw-bold text-dark">O ingresa otro monto:</label><div className="input-group input-group-lg"><span className="input-group-text">$</span><input id="custom-donation" type="number" min="1" step="1" className="form-control border-2" value={customAmount} onChange={(e) => { setCustomAmount(e.target.value); setSelectedAmount(null); }} placeholder="Ej. 200" /></div></div>
    <p className="text-center fw-semibold mb-3">{formattedAmount ? `Monto seleccionado: ${formattedAmount} MXN` : "Ingresa un monto válido para continuar."}</p>
    <a className={`btn btn-warning btn-lg w-100 fw-bold py-3 text-dark shadow-sm rounded-pill${amount === null ? " disabled" : ""}`} href="https://www.inadej.org.mx/" target="_blank" rel="noopener noreferrer" aria-disabled={amount === null} onClick={(e) => { if (amount === null) e.preventDefault(); }}><i className="bi bi-heart-fill me-2" aria-hidden="true" />Continuar en el sitio de INADEJ</a>
    <small className="text-muted text-center d-block mt-3">La página de Contigo en Casa no procesa pagos ni almacena datos bancarios. La aportación se continúa directamente en el sitio de INADEJ.</small>
  </section>;
}
