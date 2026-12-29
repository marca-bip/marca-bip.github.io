/* Monta a página do Design System a partir de config.js. Não há conteúdo aqui. */
(function () {
  "use strict";
  var D = window.DS, T = D.textos;

  // Mesma prioridade da página principal: ?lang= → escolha salva → pt.
  var lang = new URLSearchParams(location.search).get("lang");
  if (lang !== "pt" && lang !== "en") {
    try { lang = localStorage.getItem("marca-bip:lang"); } catch (e) { /* modo privado */ }
    if (lang !== "en") lang = "pt";
  }
  document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";

  function t(v) { return typeof v === "string" ? v : (v[lang] || v.pt || ""); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function x(v) { return esc(t(v)); }
  function num(n) { return lang === "pt" ? String(n).replace(".", ",") : String(n); }
  function set(slot, html) { document.querySelector('[data-slot="' + slot + '"]').innerHTML = html; }
  function chaves(o) { return Object.keys(o); }

  /* ----------------------------------------------- tokens → variáveis CSS -- */
  function hexCore(ref) { var p = ref.split("/"); return D.core.cor[p[0]][p[1]]; }
  function hexDe(token) { var p = token.split("/"); return hexCore(D.semantic[p[0]][p[1]]); }

  var raiz = document.documentElement.style;
  chaves(D.semantic).forEach(function (g) {
    chaves(D.semantic[g]).forEach(function (n) { raiz.setProperty("--" + g + "-" + n, hexCore(D.semantic[g][n])); });
  });
  ["radius", "stroke", "control", "layout"].forEach(function (g) {
    chaves(D.core[g]).forEach(function (n) { raiz.setProperty("--" + g + "-" + n, D.core[g][n] + "px"); });
  });
  D.sombras.forEach(function (s) { raiz.setProperty("--" + s.nome.replace("/", "-"), s.css); });

  /* ------------------------------------------------------------ contraste -- */
  function lum(hex) {
    var c = [1, 3, 5].map(function (i) {
      var v = parseInt(hex.substr(i, 2), 16) / 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  function razao(a, b) {
    var l = [lum(a), lum(b)].sort(function (m, n) { return n - m; });
    return (l[0] + 0.05) / (l[1] + 0.05);
  }
  function textoSobre(hex) { return razao("#FFFFFF", hex) >= razao("#16161A", hex) ? "#FFFFFF" : "#16161A"; }

  /* --------------------------------------------------------------- blocos -- */
  function secao(id, bloco, corpo) {
    return '<section class="secao" id="' + id + '"><h2>' + x(bloco.titulo) + '</h2><p class="intro">' + x(bloco.texto) + "</p>" + corpo + "</section>";
  }
  function regras(lista) {
    return '<ul class="regras">' + lista.map(function (r) { return "<li>" + x(r) + "</li>"; }).join("") + "</ul>";
  }
  function tabela(colunas, linhas, classe) {
    return '<div class="rolagem" tabindex="0"><table class="' + (classe || "") + '"><thead><tr>' +
      colunas.map(function (c) { return '<th scope="col">' + x(c) + "</th>"; }).join("") + "</tr></thead><tbody>" +
      linhas.map(function (l) { return "<tr>" + l.map(function (c) { return "<td>" + c + "</td>"; }).join("") + "</tr>"; }).join("") +
      "</tbody></table></div>";
  }

  function estrutura() {
    var E = T.estrutura;
    return secao("estrutura", E, '<ol class="passos">' + E.passos.map(function (p) {
      return '<li><span class="tag">' + x(p.tag) + "</span><h3>" + x(p.titulo) + "</h3><code>" + esc(p.exemplo) + "</code><p>" + x(p.texto) + "</p></li>";
    }).join("") + "</ol>");
  }

  function cores() {
    var C = T.cores;
    var escalas = chaves(D.core.cor).map(function (g) {
      var tons = D.core.cor[g];
      return "<h4>" + x(C.grupos[g]) + '</h4><div class="escala">' + chaves(tons).map(function (n) {
        var h = tons[n];
        return '<button type="button" data-copiar="' + h + '" title="' + x(T.copiar) + '" style="background:' + h + ";color:" + textoSobre(h) + '"><b>' + n + "</b><span>" + h + "</span></button>";
      }).join("") + "</div>";
    }).join("");
    var papeis = '<div class="papeis">' + chaves(D.semantic).map(function (g) {
      return "<div><h4>" + x(C.grupos[g]) + "</h4><ul>" + chaves(D.semantic[g]).map(function (n) {
        var ref = D.semantic[g][n];
        return '<li><i style="background:' + hexCore(ref) + '"></i><code>' + g + "/" + n + "</code><span>" + ref + "</span></li>";
      }).join("") + "</ul></div>";
    }).join("") + "</div>";
    return secao("cores", C, regras(C.regras) + "<h3>" + x(C.core) + "</h3>" + escalas + "<h3>" + x(C.semantic) + "</h3>" + papeis);
  }

  function tipografia() {
    var P = T.tipografia;
    return secao("tipografia", P, tabela(P.colunas, D.tipografia.map(function (l) {
      var chip = l[0] === "chip";
      return [
        "<code>" + l[0] + "</code>",
        '<span class="amostra' + (chip ? " amostra--chip" : "") + '" style="--d:' + l[1] + "px;--dl:" + l[2] + "px;--m:" + l[3] + "px;--ml:" + l[4] + "px;letter-spacing:" + l[5] / 100 + 'em">' + x(P.frase) + "</span>",
        l[1] + " / " + l[2], l[3] + " / " + l[4], (l[5] > 0 ? "+" : "") + num(l[5]).replace("-", "−") + "%",
      ];
    }), "tipos") + '<p class="nota">' + x(P.nota) + "</p>");
  }

  function espaco() {
    var S = T.espaco, K = D.core;
    var grade = '<div class="reguas">' + K.space.map(function (v) {
      return '<div><i style="width:' + v + 'px"></i><code>space/' + v + "</code></div>";
    }).join("") + "</div>";
    var raios = '<div class="amostras">' + chaves(K.radius).map(function (n) {
      return '<div><i class="raio" style="border-radius:' + K.radius[n] + 'px"></i><code>radius/' + n + "</code><span>" + K.radius[n] + " px</span></div>";
    }).join("") + "</div>";
    var alturas = '<div class="amostras">' + chaves(K.control).map(function (n) {
      return '<div><i class="altura" style="height:' + K.control[n] + 'px"></i><code>control/' + n + "</code><span>" + K.control[n] + " px · " + x(S.usos[n]) + "</span></div>";
    }).join("") + "</div>";
    var sombras = '<div class="amostras">' + D.sombras.map(function (s) {
      return '<div><i class="sombra" style="box-shadow:' + s.css + '"></i><code>' + s.nome + "</code></div>";
    }).join("") + '</div><p class="nota">' + x(S.sombraNota) + "</p>";
    var telas = tabela(S.telasCol, D.telas.map(function (l) { return ["<code>" + l[0] + "</code>", l[1] + " px", l[2] + " px"]; })) + '<p class="nota">' + x(S.telasNota) + "</p>";
    return secao("espaco", S, "<h3>" + x(S.grade) + "</h3>" + grade + "<h3>" + x(S.raio) + "</h3>" + raios + "<h3>" + x(S.altura) + "</h3>" + alturas +
      "<h3>" + x(S.sombra) + "</h3>" + sombras + "<h3>" + x(S.telas) + "</h3>" + telas);
  }

  /* ---------------------------------------------------------- componentes -- */
  var R = T.componentes.rotulos;
  function estagio(e) { return '<span class="ds-chip ds-chip--stage"><i style="background:var(--' + e.token.replace("/", "-") + ')"></i>' + x(e.rot) + "</span>"; }
  function etiqueta(v) { return '<span class="ds-tag">' + x(v) + "</span>"; }
  function com(rotulo, html) { return '<div class="variante">' + html + "<code>" + rotulo + "</code></div>"; }

  var DEMOS = {
    "Button": function () {
      return ["primary", "accent", "secondary"].map(function (v) {
        return '<div class="fila">' + ["default", "hover", "disabled"].map(function (s) {
          return com(v + " · " + s, '<span class="ds-btn ds-btn--' + v + " is-" + s + '">' + x(R.botao) + "</span>");
        }).join("") + "</div>";
      }).join("");
    },
    "Chip/Stage": function () { return '<div class="fila">' + D.estagios.map(function (e) { return com(e.kind, estagio(e)); }).join("") + "</div>"; },
    "Chip/Status": function () {
      return '<div class="fila">' + D.estados.map(function (e) {
        return com(e.kind, '<span class="ds-chip ds-chip--' + e.kind + '"><i></i>' + x(e.rot) + "</span>");
      }).join("") + "</div>";
    },
    "Tag": function () { return '<div class="fila">' + etiqueta(R.categoria) + "</div>"; },
    "ProjectCard": function () {
      return '<div class="fila fila--larga">' + ["default", "hover"].map(function (s) {
        return com(s, '<div class="ds-card is-' + s + '">' + etiqueta(R.categoria) + '<p class="ds-card__t">' + x(R.projeto) + '</p><p class="ds-card__r">' + x(R.resumo) + '</p><p class="ds-card__m">' + x(R.fonte) + "</p>" + estagio(D.estagios[0]) + "</div>");
      }).join("") + "</div>";
    },
    "TableRow": function () {
      function linha(k, cels) { return '<div class="ds-row ds-row--' + k + '">' + cels.map(function (c) { return "<span>" + c + "</span>"; }).join("") + "</div>"; }
      return '<div class="rolagem" tabindex="0"><div class="ds-tabela">' +
        linha("header", [x(R.colProjeto), x(R.setor), x(R.colEstagio)]) +
        linha("body", [x(R.projeto), x(R.setor), "—"]) +
        linha("body", [x(R.projeto), x(R.setor), estagio(D.estagios[0])]) + "</div></div>";
    },
    "StatTile": function () {
      return '<div class="fila fila--larga">' + ["default", "accent"].map(function (e) {
        return com(e, '<div class="ds-stat ds-stat--' + e + '"><b>000</b><span>' + x(R.indicador) + "</span><small>" + x(R.fonte) + "</small></div>");
      }).join("") + "</div>";
    },
    "BarRow": function () {
      return '<div class="barras">' + D.estagios.map(function (e) {
        return '<div class="ds-bar"><div><span>' + x(e.rot) + "</span><span>—</span></div><p><i style=\"background:var(--" + e.token.replace("/", "-") + ')"></i></p></div>';
      }).join("") + "</div>";
    },
  };

  function componentes() {
    var C = T.componentes;
    return secao("componentes", C, C.lista.map(function (c) {
      var q = C.qtd[c.id];
      return '<article class="componente"><header><h3>' + x(c.nome) + "</h3><code>" + c.id + "</code><span>" + q + " " + x(q === 1 ? C.variante : C.variantes) + "</span></header>" +
        "<p>" + x(c.desc) + '</p><div class="palco">' + DEMOS[c.id]() + '</div><p class="componente__regra">' + x(c.regra) + "</p></article>";
    }).join(""));
  }

  function acessibilidade() {
    var A = T.acessibilidade;
    return secao("acessibilidade", A, tabela(A.colunas, D.contraste.map(function (p) {
      var a = hexDe(p[0]), b = hexDe(p[1]), r = razao(a, b);
      var res = r >= 4.5 ? "ok" : r >= 3 ? "grande" : "nao";
      return ['<span class="aa" style="color:' + a + ";background:" + b + '">Aa</span>', "<code>" + p[0] + "</code>", "<code>" + p[1] + "</code>",
        // trunca em vez de arredondar: 4,49 não pode aparecer como 4,5
        num((Math.floor(r * 10) / 10).toFixed(1)) + ":1", '<span class="res res--' + res + '">' + x(A[res]) + "</span>"];
    })));
  }

  /* --------------------------------------------------------------- montar -- */
  document.title = "BIP " + t(T.titulo);
  set("capa", "<div><h1>" + x(T.titulo) + '</h1><p class="capa__sub">' + x(T.sub) + "</p><dl>" + T.numeros.map(function (n) {
    return "<div><dt>" + x(n[1]) + "</dt><dd>" + n[0] + "</dd></div>";
  }).join("") + "</dl></div>");
  set("indice", "<p>" + x(T.indice) + "</p><ul>" + ["estrutura", "cores", "tipografia", "espaco", "componentes", "acessibilidade"].map(function (id) {
    return '<li><a href="#' + id + '">' + x(T[id].titulo) + "</a></li>";
  }).join("") + "</ul>");
  document.querySelector(".indice").setAttribute("aria-label", t(T.indice));
  set("conteudo", estrutura() + cores() + tipografia() + espaco() + componentes() + acessibilidade());

  // O conteúdo nasce depois da página, então um #secao na URL precisa rolar aqui.
  var alvo = location.hash && document.getElementById(location.hash.slice(1));
  if (alvo) alvo.scrollIntoView();

  /* ----------------------------------------------------- voltar ao topo -- */
  var aoTopo = document.querySelector(".ao-topo");
  aoTopo.setAttribute("aria-label", t(T.irParaTopo));
  function mostrarAoTopo() { aoTopo.classList.toggle("ao-topo--visivel", window.scrollY > window.innerHeight); }
  window.addEventListener("scroll", mostrarAoTopo, { passive: true });
  window.addEventListener("resize", mostrarAoTopo);
  aoTopo.addEventListener("click", function () {
    window.scrollTo(0, 0);
    // O botão vai sumir: o foco do teclado volta para o índice da página.
    document.querySelector(".indice a").focus({ preventScroll: true });
  });
  mostrarAoTopo();

  /* --------------------------------------------------------- copiar cor -- */
  var timer;
  document.addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-copiar]");
    if (!b) return;
    var v = b.getAttribute("data-copiar"), el = document.querySelector(".toast");
    function ok() {
      el.textContent = t(T.copiado) + " " + v;
      el.classList.add("toast--visivel");
      clearTimeout(timer);
      timer = setTimeout(function () { el.classList.remove("toast--visivel"); }, 1600);
    }
    function legado() {
      var ta = document.createElement("textarea");
      ta.value = v; ta.style.cssText = "position:fixed;left:-9999px";
      document.body.appendChild(ta); ta.select();
      if (document.execCommand("copy")) ok();
      ta.remove(); b.focus();
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(v).then(ok, legado);
    else legado();
  });
})();
