/* Shows the recorded callback list in examples.js. Nothing here calls a model or sends a message. */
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
  function add(parent) {
    for (var i = 1; i < arguments.length; i++) parent.appendChild(arguments[i]);
    return parent;
  }
  function channelLabel(channel) {
    if (channel === "web_form") return "Web form";
    if (channel === "voicemail") return "Voicemail";
    return "Call note";
  }

  function show(i) {
    var c = cases[i];
    pane.textContent = "";
    add(pane, el("h3", "", c.name + ", " + c.city),
      el("p", "meta", channelLabel(c.channel) + " · " + c.address + ", " + c.city +
        "\n" + c.days_since_contact + " day" + (c.days_since_contact === 1 ? "" : "s") +
        " since last contact. Ranked by the code, not by the model."));

    add(pane, el("h4", "", "What the customer said"), el("p", "", c.message));
    add(pane, el("h4", "", "What the code checked"));
    var facts = el("ul", "facts");
    c.facts.forEach(function (f) { facts.appendChild(el("li", "", f)); });
    if (c.priority_reasons.length) {
      facts.appendChild(el("li", "", "Priority reasons: " + c.priority_reasons.join("; ") + "."));
    }
    add(pane, facts);

    if (c.ai) {
      add(pane, el("h4", "", "One-line summary"), el("p", "", c.ai.summary),
        el("h4", "", "Suggested next step"), el("p", "", c.ai.next_step));
      var note = el("div", "note");
      add(note, el("div", "", c.ai.draft_sms));
      add(pane, el("h4", "", "Draft text, waiting for staff"), note);
    } else if (c.withheld.length) {
      add(pane, el("h4", "", "Why there is no draft"),
        el("p", "", "The draft failed an automatic check against the lead record, so it was withheld. Staff write the text. The check reported: " + c.withheld.join("; ") + "."));
    } else {
      add(pane, el("h4", "", "Why there is no AI draft"),
        el("p", "", c.staff_next_step || "A person handles this lead."));
    }
    add(pane, add(el("p", "status"), el("b", "", c.status + ". "),
      document.createTextNode("Nothing has been sent to the customer.")));

    pick.value = String(i);
    Array.prototype.forEach.call(list.querySelectorAll("button"), function (b) {
      b.setAttribute("aria-current", String(b.dataset.i === String(i)));
    });
  }

  var ul = el("ul");
  cases.forEach(function (c, i) {
    var b = el("button");
    b.type = "button";
    b.dataset.i = i;
    add(b, el("span", "what", c.name + " · " + c.city),
      el("span", "who", c.status));
    b.addEventListener("click", function () { show(i); });
    ul.appendChild(add(el("li"), b));
    var o = el("option", "", c.name + " (" + c.city + ")");
    o.value = i;
    pick.appendChild(o);
  });
  add(list, el("div", "group", "Highest priority first"), ul);
  pick.addEventListener("change", function () { show(Number(pick.value)); });
  show(0);
})();
