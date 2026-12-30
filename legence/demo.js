/* Shows the recorded results in examples.js. Nothing here calls a model, a server or a payment system. */
(function () {
  "use strict";
  var cases = window.EXAMPLES;
  var list = document.getElementById("queue-list");
  var pick = document.getElementById("queue-select");
  var pane = document.getElementById("case");

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }
  function money(x) {
    return "$" + x.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function add(parent) {
    for (var i = 1; i < arguments.length; i++) parent.appendChild(arguments[i]);
    return parent;
  }

  function matchTable(c) {
    var table = el("table", "match"), head = el("tr"), body = el("tbody");
    ["Item", "PO", "Received", "Invoice"].forEach(function (h) {
      var th = el("th", "", h);
      th.scope = "col";
      head.appendChild(th);
    });
    function row(cells, off) {
      var tr = el("tr");
      cells.forEach(function (text, i) {
        var td = el("td", off === i ? "off" : "", text);
        td.setAttribute("data-label", ["Item", "PO", "Received", "Invoice"][i]);
        tr.appendChild(td);
      });
      body.appendChild(tr);
    }
    c.lines.forEach(function (ln) {
      row([
        ln.line + ". " + ln.item,
        ln.po_qty === null ? "No PO" : ln.po_qty + " " + ln.unit + " at " + money(ln.po_price) + (ln.change_order ? " (with " + ln.change_order + ")" : ""),
        ln.received_qty === null ? "No record" : ln.received_qty + " " + ln.unit,
        (ln.inv_qty === null ? "Quantity unreadable" : ln.inv_qty + " " + ln.unit) + " at " + money(ln.inv_price) +
          (ln.inv_amount === null ? ", amount unreadable" : ln.inv_qty === 1 ? "" : ", total " + money(ln.inv_amount))
      ], ln.off);
    });
    if (c.retainage_pct) {
      row(["Retainage", c.retainage_pct + "%", "", c.retainage_withheld ? money(c.retainage_withheld) : "None shown"], c.retainage_withheld ? -1 : 3);
    }
    return add(table, add(el("thead"), head), body);
  }

  function show(i) {
    var c = cases[i];
    pane.textContent = "";
    add(pane, el("h3", "", c.title),
      el("p", "meta", c.supplier + " invoice " + c.invoice + ", " + (c.total === null ? "total unreadable" : money(c.total)) +
        ". " + (c.po ? c.po + ", receipt " + c.receipts.join(", ") : "No PO or receipt on file") +
        ".\nJob number " + c.job + ", cost code " + c.cost_code + "."),
      matchTable(c));

    if (c.ai) {
      add(pane, el("h4", "", "Why it stopped, in plain language"), el("p", "", c.ai.explanation),
        el("h4", "", "Suggested next step"), el("p", "", c.ai.next_step));
      var note = el("div", "note");
      add(note, el("div", "subject", c.ai.note_subject), el("div", "", c.ai.note_body));
      add(pane, el("h4", "", "Draft note to the supplier"), note);
    } else if (c.withheld.length) {
      add(pane, el("h4", "", "What the code found"));
      c.facts.forEach(function (f) { add(pane, el("p", "", f)); });
      add(pane, el("h4", "", "Why there is no AI draft"),
        el("p", "", "The AI’s text failed an automatic check, so it was withheld and the accountant writes this note. The check reported: " + c.withheld.join("; ") + "."));
    } else if (c.kind === "bank_detail_change") {
      add(pane, el("h4", "", "Why it stopped"),
        el("p", "", "The invoice asks for payment to an account that does not match the supplier record. A fixed rule holds it. The AI is never called, and there is no draft."),
        el("h4", "", "Next step"),
        el("p", "", "The AP manager calls the supplier on the phone number already on file, not one printed on the invoice."));
    } else {
      add(pane, el("h4", "", "Result"),
        el("p", "", "Price, quantity and arithmetic agree across the invoice, the PO and the receipt" +
          (c.lines.some(function (l) { return l.change_order; }) ? ", including the approved change order" : "") +
          ". There is nothing to explain, so the AI is not called."));
    }
    add(pane, add(el("p", "status"), el("b", "", c.waiting_on + ". "), document.createTextNode("Nothing has been approved, paid or sent.")));

    pick.value = String(i);
    Array.prototype.forEach.call(list.querySelectorAll("button"), function (b) {
      b.setAttribute("aria-current", String(b.dataset.i === String(i)));
    });
  }

  function group(label, wanted) {
    var ul = el("ul"), og = el("optgroup");
    og.label = label;
    cases.forEach(function (c, i) {
      if ((c.kind === "none") === wanted) return;
      var b = el("button");
      b.type = "button";
      b.dataset.i = i;
      add(b, el("span", "what", c.title), el("span", "who", c.supplier + ", " + c.invoice));
      b.addEventListener("click", function () { show(i); });
      ul.appendChild(add(el("li"), b));
      var o = el("option", "", c.title + " (" + c.invoice + ")");
      o.value = i;
      og.appendChild(o);
    });
    add(list, el("div", "group", label), ul);
    pick.appendChild(og);
  }
  group("Needs a decision", true);
  group("Matched, waiting for approval", false);
  pick.addEventListener("change", function () { show(Number(pick.value)); });
  show(0);
})();
