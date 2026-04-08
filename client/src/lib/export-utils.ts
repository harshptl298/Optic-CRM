import type { Customer, Invoice } from "@/lib/mock-data";
import { formatCustomerAddress, getInvoiceBalance, getInvoicePaidTotal } from "@/lib/mock-data";

function downloadFile(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function buildInvoiceHtml(invoice: Invoice, customer: Customer) {
  const paymentsMarkup = invoice.payments
    .map(
      (payment) => `
        <tr>
          <td>${payment.paymentDate}</td>
          <td>${payment.paymentMethod}</td>
          <td>${payment.paymentReference || "-"}</td>
          <td style="text-align:right;">$${payment.amountPaid.toFixed(2)}</td>
        </tr>`,
    )
    .join("");

  const itemsMarkup = invoice.items
    .map(
      (item) => `
        <tr>
          <td>${item.type}</td>
          <td>${item.brandModel || "-"}</td>
          <td>${item.description}</td>
          <td style="text-align:center;">${item.quantity}</td>
          <td style="text-align:right;">$${item.unitPrice.toFixed(2)}</td>
          <td style="text-align:right;">$${item.discount.toFixed(2)}</td>
          <td style="text-align:right;">$${item.tax.toFixed(2)}</td>
          <td style="text-align:right; font-weight:600;">$${item.lineTotal.toFixed(2)}</td>
        </tr>`,
    )
    .join("");

  return `<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
    <title>${invoice.invoiceNumber}</title>
    <style>
      body { font-family: Arial, sans-serif; padding: 32px; color: #111827; }
      h1, h2, h3 { margin: 0 0 12px; }
      .row { display: flex; justify-content: space-between; gap: 24px; margin-bottom: 24px; }
      .card { border: 1px solid #e5e7eb; border-radius: 14px; padding: 18px; flex: 1; }
      table { width: 100%; border-collapse: collapse; margin-top: 12px; }
      th, td { border-bottom: 1px solid #e5e7eb; padding: 10px 8px; font-size: 14px; vertical-align: top; }
      th { text-align: left; background: #f8fafc; }
      .totals { margin-top: 24px; width: 360px; margin-left: auto; }
      .totals div { display: flex; justify-content: space-between; padding: 6px 0; }
      .grand { font-size: 18px; font-weight: 700; border-top: 1px solid #d1d5db; margin-top: 6px; padding-top: 12px; }
    </style>
  </head>
  <body>
    <h1>${invoice.invoiceNumber}</h1>
    <p>Visit date: ${invoice.visitDate} · Due date: ${invoice.dueDate || "Not set"} · Status: ${invoice.status}</p>

    <div class="row">
      <div class="card">
        <h3>Customer</h3>
        <div><strong>${customer.fullName}</strong></div>
        <div>${customer.id}</div>
        <div>${customer.primaryPhone}</div>
        <div>${customer.email}</div>
        <div>${formatCustomerAddress(customer)}</div>
      </div>
      <div class="card">
        <h3>Visit notes</h3>
        <div><strong>Lens details:</strong> ${invoice.lensDetails || "Not recorded"}</div>
        <div><strong>Frames quantity:</strong> ${invoice.framesQuantity ?? 0}</div>
        <div><strong>Glasses quantity:</strong> ${invoice.glassesQuantity ?? 0}</div>
        <div style="margin-top:10px;"><strong>Notes:</strong> ${invoice.notes || "No notes recorded"}</div>
      </div>
    </div>

    <h2>Line items</h2>
    <table>
      <thead>
        <tr>
          <th>Type</th>
          <th>Brand / model</th>
          <th>Description</th>
          <th>Qty</th>
          <th>Unit</th>
          <th>Discount</th>
          <th>Tax</th>
          <th>Total</th>
        </tr>
      </thead>
      <tbody>${itemsMarkup}</tbody>
    </table>

    <div class="totals">
      <div><span>Subtotal</span><strong>$${invoice.subtotal.toFixed(2)}</strong></div>
      <div><span>Discount</span><strong>$${invoice.discountTotal.toFixed(2)}</strong></div>
      <div><span>Tax</span><strong>$${invoice.taxTotal.toFixed(2)}</strong></div>
      <div><span>Paid</span><strong>$${getInvoicePaidTotal(invoice).toFixed(2)}</strong></div>
      <div class="grand"><span>Balance due</span><strong>$${getInvoiceBalance(invoice).toFixed(2)}</strong></div>
    </div>

    <h2 style="margin-top:32px;">Payments</h2>
    <table>
      <thead>
        <tr>
          <th>Date</th>
          <th>Method</th>
          <th>Reference</th>
          <th style="text-align:right;">Amount</th>
        </tr>
      </thead>
      <tbody>${paymentsMarkup || "<tr><td colspan='4'>No payments recorded</td></tr>"}</tbody>
    </table>
  </body>
</html>`;
}

export function printInvoice(invoice: Invoice, customer: Customer) {
  const html = buildInvoiceHtml(invoice, customer);
  const popup = window.open("", "_blank", "width=1000,height=900");
  if (!popup) {
    return false;
  }
  popup.document.open();
  popup.document.write(html);
  popup.document.close();
  popup.focus();
  popup.print();
  return true;
}

export function downloadInvoiceDocument(invoice: Invoice, customer: Customer) {
  downloadFile(`${invoice.invoiceNumber}.html`, buildInvoiceHtml(invoice, customer), "text/html;charset=utf-8");
}

export function downloadInvoicesCsv(invoices: Invoice[], customers: Customer[]) {
  const rows = invoices.map((invoice) => {
    const customer = customers.find((item) => item.id === invoice.customerId);
    return [
      invoice.invoiceNumber,
      customer?.fullName || "Unknown Customer",
      invoice.visitDate,
      invoice.dueDate || "",
      invoice.status,
      invoice.grandTotal.toFixed(2),
      getInvoicePaidTotal(invoice).toFixed(2),
      getInvoiceBalance(invoice).toFixed(2),
      invoice.staffMember,
    ];
  });

  const csv = [
    ["Invoice Number", "Customer", "Visit Date", "Due Date", "Status", "Grand Total", "Paid", "Balance", "Staff"],
    ...rows,
  ]
    .map((row) => row.map((value) => `"${String(value).replaceAll("\"", '""')}"`).join(","))
    .join("\n");

  downloadFile("optiflow-invoices.csv", csv, "text/csv;charset=utf-8");
}
