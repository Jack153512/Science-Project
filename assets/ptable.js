/* Periodic table. Data supplied by the site owner, rendered with the site's own styles. */
(function () {
  var CATS = {
    "alkali metal": ["Alkali metals", "#f3d9b8"],
    "alkaline earth metal": ["Alkaline earth metals", "#efe6a8"],
    "transition metal": ["Transition metals", "#dccbe3"],
    "post-transition metal": ["Post-transition metals", "#c3d6e6"],
    "metalloid": ["Metalloids", "#bcd9d2"],
    "reactive nonmetal": ["Reactive nonmetals", "#cde3c4"],
    "noble gas": ["Noble gases", "#f0c9bb"],
    "lanthanide": ["Lanthanides", "#efc4d2"],
    "actinide": ["Actinides", "#d6cdc6"],
    "unknown": ["Properties unknown", "#e6e9e5"]
  };
  // [Z, symbol, name, mass, category, column, row, shells, phase, configuration]
  var EL = [
[1,"H","Hydrogen","1.008","reactive nonmetal",1,1,[1],"Gas","1s¹"],
[2,"He","Helium","4.0026","noble gas",18,1,[2],"Gas","1s²"],
[3,"Li","Lithium","6.94","alkali metal",1,2,[2,1],"Solid","[He] 2s¹"],
[4,"Be","Beryllium","9.0122","alkaline earth metal",2,2,[2,2],"Solid","[He] 2s²"],
[5,"B","Boron","10.81","metalloid",13,2,[2,3],"Solid","[He] 2s² 2p¹"],
[6,"C","Carbon","12.011","reactive nonmetal",14,2,[2,4],"Solid","[He] 2s² 2p²"],
[7,"N","Nitrogen","14.007","reactive nonmetal",15,2,[2,5],"Gas","[He] 2s² 2p³"],
[8,"O","Oxygen","15.999","reactive nonmetal",16,2,[2,6],"Gas","[He] 2s² 2p⁴"],
[9,"F","Fluorine","18.998","reactive nonmetal",17,2,[2,7],"Gas","[He] 2s² 2p⁵"],
[10,"Ne","Neon","20.180","noble gas",18,2,[2,8],"Gas","[He] 2s² 2p⁶"],
[11,"Na","Sodium","22.990","alkali metal",1,3,[2,8,1],"Solid","[Ne] 3s¹"],
[12,"Mg","Magnesium","24.305","alkaline earth metal",2,3,[2,8,2],"Solid","[Ne] 3s²"],
[13,"Al","Aluminium","26.982","post-transition metal",13,3,[2,8,3],"Solid","[Ne] 3s² 3p¹"],
[14,"Si","Silicon","28.085","metalloid",14,3,[2,8,4],"Solid","[Ne] 3s² 3p²"],
[15,"P","Phosphorus","30.974","reactive nonmetal",15,3,[2,8,5],"Solid","[Ne] 3s² 3p³"],
[16,"S","Sulfur","32.06","reactive nonmetal",16,3,[2,8,6],"Solid","[Ne] 3s² 3p⁴"],
[17,"Cl","Chlorine","35.45","reactive nonmetal",17,3,[2,8,7],"Gas","[Ne] 3s² 3p⁵"],
[18,"Ar","Argon","39.948","noble gas",18,3,[2,8,8],"Gas","[Ne] 3s² 3p⁶"],
[19,"K","Potassium","39.098","alkali metal",1,4,[2,8,8,1],"Solid","[Ar] 4s¹"],
[20,"Ca","Calcium","40.078","alkaline earth metal",2,4,[2,8,8,2],"Solid","[Ar] 4s²"],
[21,"Sc","Scandium","44.956","transition metal",3,4,[2,8,9,2],"Solid","[Ar] 3d¹ 4s²"],
[22,"Ti","Titanium","47.867","transition metal",4,4,[2,8,10,2],"Solid","[Ar] 3d² 4s²"],
[23,"V","Vanadium","50.942","transition metal",5,4,[2,8,11,2],"Solid","[Ar] 3d³ 4s²"],
[24,"Cr","Chromium","51.996","transition metal",6,4,[2,8,13,1],"Solid","[Ar] 3d⁵ 4s¹"],
[25,"Mn","Manganese","54.938","transition metal",7,4,[2,8,13,2],"Solid","[Ar] 3d⁵ 4s²"],
[26,"Fe","Iron","55.845","transition metal",8,4,[2,8,14,2],"Solid","[Ar] 3d⁶ 4s²"],
[27,"Co","Cobalt","58.933","transition metal",9,4,[2,8,15,2],"Solid","[Ar] 3d⁷ 4s²"],
[28,"Ni","Nickel","58.693","transition metal",10,4,[2,8,16,2],"Solid","[Ar] 3d⁸ 4s²"],
[29,"Cu","Copper","63.546","transition metal",11,4,[2,8,18,1],"Solid","[Ar] 3d¹⁰ 4s¹"],
[30,"Zn","Zinc","65.38","transition metal",12,4,[2,8,18,2],"Solid","[Ar] 3d¹⁰ 4s²"],
[31,"Ga","Gallium","69.723","post-transition metal",13,4,[2,8,18,3],"Solid","[Ar] 3d¹⁰ 4s² 4p¹"],
[32,"Ge","Germanium","72.630","metalloid",14,4,[2,8,18,4],"Solid","[Ar] 3d¹⁰ 4s² 4p²"],
[33,"As","Arsenic","74.922","metalloid",15,4,[2,8,18,5],"Solid","[Ar] 3d¹⁰ 4s² 4p³"],
[34,"Se","Selenium","78.971","reactive nonmetal",16,4,[2,8,18,6],"Solid","[Ar] 3d¹⁰ 4s² 4p⁴"],
[35,"Br","Bromine","79.904","reactive nonmetal",17,4,[2,8,18,7],"Liquid","[Ar] 3d¹⁰ 4s² 4p⁵"],
[36,"Kr","Krypton","83.798","noble gas",18,4,[2,8,18,8],"Gas","[Ar] 3d¹⁰ 4s² 4p⁶"],
[37,"Rb","Rubidium","85.468","alkali metal",1,5,[2,8,18,8,1],"Solid","[Kr] 5s¹"],
[38,"Sr","Strontium","87.62","alkaline earth metal",2,5,[2,8,18,8,2],"Solid","[Kr] 5s²"],
[39,"Y","Yttrium","88.906","transition metal",3,5,[2,8,18,9,2],"Solid","[Kr] 4d¹ 5s²"],
[40,"Zr","Zirconium","91.224","transition metal",4,5,[2,8,18,10,2],"Solid","[Kr] 4d² 5s²"],
[41,"Nb","Niobium","92.906","transition metal",5,5,[2,8,18,12,1],"Solid","[Kr] 4d⁴ 5s¹"],
[42,"Mo","Molybdenum","95.95","transition metal",6,5,[2,8,18,13,1],"Solid","[Kr] 4d⁵ 5s¹"],
[43,"Tc","Technetium","98","transition metal",7,5,[2,8,18,13,2],"Solid","[Kr] 4d⁵ 5s²"],
[44,"Ru","Ruthenium","101.07","transition metal",8,5,[2,8,18,15,1],"Solid","[Kr] 4d⁷ 5s¹"],
[45,"Rh","Rhodium","102.91","transition metal",9,5,[2,8,18,16,1],"Solid","[Kr] 4d⁸ 5s¹"],
[46,"Pd","Palladium","106.42","transition metal",10,5,[2,8,18,18],"Solid","[Kr] 4d¹⁰"],
[47,"Ag","Silver","107.87","transition metal",11,5,[2,8,18,18,1],"Solid","[Kr] 4d¹⁰ 5s¹"],
[48,"Cd","Cadmium","112.41","transition metal",12,5,[2,8,18,18,2],"Solid","[Kr] 4d¹⁰ 5s²"],
[49,"In","Indium","114.82","post-transition metal",13,5,[2,8,18,18,3],"Solid","[Kr] 4d¹⁰ 5s² 5p¹"],
[50,"Sn","Tin","118.71","post-transition metal",14,5,[2,8,18,18,4],"Solid","[Kr] 4d¹⁰ 5s² 5p²"],
[51,"Sb","Antimony","121.76","metalloid",15,5,[2,8,18,18,5],"Solid","[Kr] 4d¹⁰ 5s² 5p³"],
[52,"Te","Tellurium","127.60","metalloid",16,5,[2,8,18,18,6],"Solid","[Kr] 4d¹⁰ 5s² 5p⁴"],
[53,"I","Iodine","126.90","reactive nonmetal",17,5,[2,8,18,18,7],"Solid","[Kr] 4d¹⁰ 5s² 5p⁵"],
[54,"Xe","Xenon","131.29","noble gas",18,5,[2,8,18,18,8],"Gas","[Kr] 4d¹⁰ 5s² 5p⁶"],
[55,"Cs","Caesium","132.91","alkali metal",1,6,[2,8,18,18,8,1],"Solid","[Xe] 6s¹"],
[56,"Ba","Barium","137.33","alkaline earth metal",2,6,[2,8,18,18,8,2],"Solid","[Xe] 6s²"],
[57,"La","Lanthanum","138.91","lanthanide",3,9,[2,8,18,18,9,2],"Solid","[Xe] 5d¹ 6s²"],
[58,"Ce","Cerium","140.12","lanthanide",4,9,[2,8,18,19,9,2],"Solid","[Xe] 4f¹ 5d¹ 6s²"],
[59,"Pr","Praseodymium","140.91","lanthanide",5,9,[2,8,18,21,8,2],"Solid","[Xe] 4f³ 6s²"],
[60,"Nd","Neodymium","144.24","lanthanide",6,9,[2,8,18,22,8,2],"Solid","[Xe] 4f⁴ 6s²"],
[61,"Pm","Promethium","145","lanthanide",7,9,[2,8,18,23,8,2],"Solid","[Xe] 4f⁵ 6s²"],
[62,"Sm","Samarium","150.36","lanthanide",8,9,[2,8,18,24,8,2],"Solid","[Xe] 4f⁶ 6s²"],
[63,"Eu","Europium","151.96","lanthanide",9,9,[2,8,18,25,8,2],"Solid","[Xe] 4f⁷ 6s²"],
[64,"Gd","Gadolinium","157.25","lanthanide",10,9,[2,8,18,25,9,2],"Solid","[Xe] 4f⁷ 5d¹ 6s²"],
[65,"Tb","Terbium","158.93","lanthanide",11,9,[2,8,18,27,8,2],"Solid","[Xe] 4f⁹ 6s²"],
[66,"Dy","Dysprosium","162.50","lanthanide",12,9,[2,8,18,28,8,2],"Solid","[Xe] 4f¹⁰ 6s²"],
[67,"Ho","Holmium","164.93","lanthanide",13,9,[2,8,18,29,8,2],"Solid","[Xe] 4f¹¹ 6s²"],
[68,"Er","Erbium","167.26","lanthanide",14,9,[2,8,18,30,8,2],"Solid","[Xe] 4f¹² 6s²"],
[69,"Tm","Thulium","168.93","lanthanide",15,9,[2,8,18,31,8,2],"Solid","[Xe] 4f¹³ 6s²"],
[70,"Yb","Ytterbium","173.05","lanthanide",16,9,[2,8,18,32,8,2],"Solid","[Xe] 4f¹⁴ 6s²"],
[71,"Lu","Lutetium","174.97","lanthanide",17,9,[2,8,18,32,9,2],"Solid","[Xe] 4f¹⁴ 5d¹ 6s²"],
[72,"Hf","Hafnium","178.49","transition metal",4,6,[2,8,18,32,10,2],"Solid","[Xe] 4f¹⁴ 5d² 6s²"],
[73,"Ta","Tantalum","180.95","transition metal",5,6,[2,8,18,32,11,2],"Solid","[Xe] 4f¹⁴ 5d³ 6s²"],
[74,"W","Tungsten","183.84","transition metal",6,6,[2,8,18,32,12,2],"Solid","[Xe] 4f¹⁴ 5d⁴ 6s²"],
[75,"Re","Rhenium","186.21","transition metal",7,6,[2,8,18,32,13,2],"Solid","[Xe] 4f¹⁴ 5d⁵ 6s²"],
[76,"Os","Osmium","190.23","transition metal",8,6,[2,8,18,32,14,2],"Solid","[Xe] 4f¹⁴ 5d⁶ 6s²"],
[77,"Ir","Iridium","192.22","transition metal",9,6,[2,8,18,32,15,2],"Solid","[Xe] 4f¹⁴ 5d⁷ 6s²"],
[78,"Pt","Platinum","195.08","transition metal",10,6,[2,8,18,32,17,1],"Solid","[Xe] 4f¹⁴ 5d⁹ 6s¹"],
[79,"Au","Gold","196.97","transition metal",11,6,[2,8,18,32,18,1],"Solid","[Xe] 4f¹⁴ 5d¹⁰ 6s¹"],
[80,"Hg","Mercury","200.59","transition metal",12,6,[2,8,18,32,18,2],"Liquid","[Xe] 4f¹⁴ 5d¹⁰ 6s²"],
[81,"Tl","Thallium","204.38","post-transition metal",13,6,[2,8,18,32,18,3],"Solid","[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p¹"],
[82,"Pb","Lead","207.2","post-transition metal",14,6,[2,8,18,32,18,4],"Solid","[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p²"],
[83,"Bi","Bismuth","208.98","post-transition metal",15,6,[2,8,18,32,18,5],"Solid","[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p³"],
[84,"Po","Polonium","209","post-transition metal",16,6,[2,8,18,32,18,6],"Solid","[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁴"],
[85,"At","Astatine","210","metalloid",17,6,[2,8,18,32,18,7],"Solid","[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁵"],
[86,"Rn","Radon","222","noble gas",18,6,[2,8,18,32,18,8],"Gas","[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁶"],
[87,"Fr","Francium","223","alkali metal",1,7,[2,8,18,32,18,8,1],"Solid","[Rn] 7s¹"],
[88,"Ra","Radium","226","alkaline earth metal",2,7,[2,8,18,32,18,8,2],"Solid","[Rn] 7s²"],
[89,"Ac","Actinium","227","actinide",3,10,[2,8,18,32,18,9,2],"Solid","[Rn] 6d¹ 7s²"],
[90,"Th","Thorium","232.04","actinide",4,10,[2,8,18,32,18,10,2],"Solid","[Rn] 6d² 7s²"],
[91,"Pa","Protactinium","231.04","actinide",5,10,[2,8,18,32,20,9,2],"Solid","[Rn] 5f² 6d¹ 7s²"],
[92,"U","Uranium","238.03","actinide",6,10,[2,8,18,32,21,9,2],"Solid","[Rn] 5f³ 6d¹ 7s²"],
[93,"Np","Neptunium","237","actinide",7,10,[2,8,18,32,22,9,2],"Solid","[Rn] 5f⁴ 6d¹ 7s²"],
[94,"Pu","Plutonium","244","actinide",8,10,[2,8,18,32,24,8,2],"Solid","[Rn] 5f⁶ 7s²"],
[95,"Am","Americium","243","actinide",9,10,[2,8,18,32,25,8,2],"Solid","[Rn] 5f⁷ 7s²"],
[96,"Cm","Curium","247","actinide",10,10,[2,8,18,32,25,9,2],"Solid","[Rn] 5f⁷ 6d¹ 7s²"],
[97,"Bk","Berkelium","247","actinide",11,10,[2,8,18,32,27,8,2],"Solid","[Rn] 5f⁹ 7s²"],
[98,"Cf","Californium","251","actinide",12,10,[2,8,18,32,28,8,2],"Solid","[Rn] 5f¹⁰ 7s²"],
[99,"Es","Einsteinium","252","actinide",13,10,[2,8,18,32,29,8,2],"Solid","[Rn] 5f¹¹ 7s²"],
[100,"Fm","Fermium","257","actinide",14,10,[2,8,18,32,30,8,2],"Solid","[Rn] 5f¹² 7s²"],
[101,"Md","Mendelevium","258","actinide",15,10,[2,8,18,32,31,8,2],"Solid","[Rn] 5f¹³ 7s²"],
[102,"No","Nobelium","259","actinide",16,10,[2,8,18,32,32,8,2],"Solid","[Rn] 5f¹⁴ 7s²"],
[103,"Lr","Lawrencium","266","actinide",17,10,[2,8,18,32,32,8,3],"Solid","[Rn] 5f¹⁴ 7s² 7p¹"],
[104,"Rf","Rutherfordium","267","transition metal",4,7,[2,8,18,32,32,10,2],"Solid","[Rn] 5f¹⁴ 6d² 7s²"],
[105,"Db","Dubnium","268","transition metal",5,7,[2,8,18,32,32,11,2],"Solid","[Rn] 5f¹⁴ 6d³ 7s²"],
[106,"Sg","Seaborgium","269","transition metal",6,7,[2,8,18,32,32,12,2],"Solid","[Rn] 5f¹⁴ 6d⁴ 7s²"],
[107,"Bh","Bohrium","270","transition metal",7,7,[2,8,18,32,32,13,2],"Solid","[Rn] 5f¹⁴ 6d⁵ 7s²"],
[108,"Hs","Hassium","277","transition metal",8,7,[2,8,18,32,32,14,2],"Solid","[Rn] 5f¹⁴ 6d⁶ 7s²"],
[109,"Mt","Meitnerium","278","unknown",9,7,[2,8,18,32,32,15,2],"Solid","[Rn] 5f¹⁴ 6d⁷ 7s²"],
[110,"Ds","Darmstadtium","281","unknown",10,7,[2,8,18,32,32,17,1],"Solid","[Rn] 5f¹⁴ 6d⁹ 7s¹"],
[111,"Rg","Roentgenium","282","unknown",11,7,[2,8,18,32,32,18,1],"Solid","[Rn] 5f¹⁴ 6d¹⁰ 7s¹"],
[112,"Cn","Copernicium","285","transition metal",12,7,[2,8,18,32,32,18,2],"Gas","[Rn] 5f¹⁴ 6d¹⁰ 7s²"],
[113,"Nh","Nihonium","286","unknown",13,7,[2,8,18,32,32,18,3],"Solid","[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p¹"],
[114,"Fl","Flerovium","289","unknown",14,7,[2,8,18,32,32,18,4],"Solid","[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p²"],
[115,"Mc","Moscovium","290","unknown",15,7,[2,8,18,32,32,18,5],"Solid","[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p³"],
[116,"Lv","Livermorium","293","unknown",16,7,[2,8,18,32,32,18,6],"Solid","[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁴"],
[117,"Ts","Tennessine","294","unknown",17,7,[2,8,18,32,32,18,7],"Solid","[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁵"],
[118,"Og","Oganesson","294","unknown",18,7,[2,8,18,32,32,18,8],"Solid","[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁶"]
  ];
  var root = document.querySelector('[data-embed="ptable"]');
  if (!root) return;
  var sel = 6, cat = null, q = "";
  root.innerHTML =
    '<div class="pt-top"><input class="pt-search" type="search" placeholder="Search name, symbol or number" aria-label="Search elements"></div>' +
    '<div class="pt-legend"></div>' +
    '<div class="pt-layout"><div class="pt-scroll"><div class="pt-grid"></div></div><aside class="pt-card" aria-live="polite"></aside></div>';
  var grid = root.querySelector(".pt-grid"), legend = root.querySelector(".pt-legend"),
      card = root.querySelector(".pt-card"), input = root.querySelector(".pt-search");

  function bohr(sh) {
    var s = 160, c = s / 2, maxR = 72, minR = 16, st = sh.length > 1 ? (maxR - minR) / (sh.length - 1) : 0;
    var o = '<svg viewBox="0 0 ' + s + ' ' + s + '" role="img" aria-label="Electron shells: ' + sh.join(", ") + '">';
    o += '<circle cx="' + c + '" cy="' + c + '" r="7" fill="#36644b"/>';
    sh.forEach(function (n, i) {
      var r = minR + i * st;
      o += '<circle cx="' + c + '" cy="' + c + '" r="' + r + '" fill="none" stroke="#9aa398" stroke-width="1.2"/>';
      for (var e = 0; e < n; e++) {
        var a = 2 * Math.PI * e / n - Math.PI / 2;
        o += '<circle cx="' + (c + r * Math.cos(a)).toFixed(1) + '" cy="' + (c + r * Math.sin(a)).toFixed(1) + '" r="2.6" fill="#202923"/>';
      }
    });
    return o + "</svg>";
  }

  function detail(el) {
    var ci = CATS[el[4]];
    card.innerHTML =
      '<div class="pt-hero" style="background:' + ci[1] + '"><span class="pt-bigsym">' + el[1] + '</span><div><h3>' + el[2] +
      '</h3><span>' + el[0] + " \u00b7 " + ci[0] + "</span></div></div>" +
      '<div class="pt-bohr">' + bohr(el[7]) + "</div>" +
      '<ul class="pt-props"><li><span>Atomic number</span><b>' + el[0] + "</b></li>" +
      "<li><span>Atomic mass</span><b>" + el[3] + " u</b></li>" +
      "<li><span>Phase at room temperature</span><b>" + el[8] + "</b></li>" +
      "<li><span>Electron configuration</span><b>" + el[9] + "</b></li>" +
      "<li><span>Electrons per shell</span><b>" + el[7].join(", ") + "</b></li></ul>";
  }

  function paint() {
    var t = q.trim().toLowerCase();
    grid.querySelectorAll(".pt-tile").forEach(function (b) {
      var e = EL[+b.dataset.z - 1];
      var okC = !cat || e[4] === cat;
      var okS = !t || e[2].toLowerCase().indexOf(t) > -1 || e[1].toLowerCase() === t || String(e[0]) === t;
      b.classList.toggle("on", e[0] === sel);
      b.classList.toggle("dim", !(okC && okS));
      b.setAttribute("aria-pressed", e[0] === sel ? "true" : "false");
    });
    legend.querySelectorAll("button").forEach(function (b) { b.classList.toggle("on", b.dataset.k === cat); });
  }

  Object.keys(CATS).forEach(function (k) {
    var b = document.createElement("button");
    b.type = "button"; b.dataset.k = k; b.textContent = CATS[k][0]; b.style.background = CATS[k][1];
    b.onclick = function () { cat = cat === k ? null : k; paint(); };
    legend.appendChild(b);
  });

  EL.forEach(function (e) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "pt-tile"; b.dataset.z = e[0];
    b.style.gridColumn = e[5]; b.style.gridRow = e[6]; b.style.background = CATS[e[4]][1];
    b.title = e[2];
    b.innerHTML = "<i>" + e[0] + "</i><strong>" + e[1] + "</strong>";
    b.onclick = function () { sel = e[0]; paint(); detail(e); };
    grid.appendChild(b);
  });
  [["57\u201371", 6], ["89\u2013103", 7]].forEach(function (p) {
    var d = document.createElement("div");
    d.className = "pt-gap"; d.style.gridColumn = 3; d.style.gridRow = p[1]; d.textContent = p[0];
    grid.appendChild(d);
  });

  input.addEventListener("input", function (e) { q = e.target.value; paint(); });
  detail(EL[sel - 1]); paint();
})();
