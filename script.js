// Executive directives (home page)
(function () {
  var box = document.getElementById("directive-text");
  var btn = document.getElementById("directive-next");
  if (!box || !btn) return;

  var directives = [
    "Deborah E. has a SWOT analysis framework for your junk drawers. Jonathan will send it along shortly.",
    "Comment PANTSUIT to get Deborah E.'s wardrobe organization system sent to you, once Jonathan has finished the workflow.",
    "Jonathan has been asked to align your linen closet with the company's core values. He is still locating the company's core values.",
    "Helpful tip from Deborah E. Look for vertical integration synergies and supply chain efficiencies in your garage shelving units.",
    "Jonathan will circle back on your spice rack as soon as he has finished circling back on everything else.",
    "Deborah E. will be leveraging your hall closet's core competencies. The hall closet is expected to be ISO-3000 and SOC-2 compliant by Friday.",
    "Please align your bookshelf with your long-term vision. Then, for balance, with the alphabet.",
    "BB is on the case. Deborah E. will take credit."
  ];
  var i = 0;
  btn.addEventListener("click", function () {
    i = (i + 1) % directives.length;
    box.textContent = directives[i];
  });
})();

// Contact form (mockup: nothing is sent anywhere)
(function () {
  var form = document.getElementById("contact-form");
  var thanks = document.getElementById("thanks");
  if (!form || !thanks) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    form.style.display = "none";
    thanks.classList.add("show");
    thanks.focus();
  });
})();
