if (!window.__NUVEM_AUTO_LOADED__) {
  window.__NUVEM_AUTO_LOADED__ = true;

  let abortarExecucao = false;

  function norm(txt) {
    return (txt || "")
      .toString()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      .replace(/\*/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function limparIconesTexto(txt) {
    return norm(txt)
      .replace(/^(add|plus|post_add|note_add|playlist_add|\+)\s*/g, "")
      .trim();
  }

  function deveExecutarCampo(dados, nomeCampo) {
    if (!Array.isArray(dados?.stop_after_fields) || !dados.stop_after_fields.length) return true;
    return dados.stop_after_fields.includes(nomeCampo);
  }

  function estaVisivelNaTela(el) {
    if (!el) return false;
    const r = el.getBoundingClientRect();
    if (r.width <= 12 || r.height <= 12) return false;
    if (r.bottom <= 0 || r.top >= window.innerHeight || r.right <= 0 || r.left >= window.innerWidth) return false;
    const style = window.getComputedStyle(el);
    if (
      style.display === "none" ||
      style.visibility === "hidden" ||
      parseFloat(style.opacity || "1") <= 0.05 ||
      style.pointerEvents === "none"
    ) {
      return false;
    }
    return true;
  }

  function encontrarContentorModalLookup(el) {
    let curr = el ? el.parentElement : null;
    while (curr && curr !== document.body) {
      const r = curr.getBoundingClientRect();
      const st = window.getComputedStyle(curr);
      const z = parseInt(st.zIndex || "0", 10);
      const ehOverlay =
        curr.matches("[role='dialog'], .modal, .cdk-overlay-pane, [aria-modal='true']") ||
        st.position === "fixed" ||
        st.position === "sticky" ||
        (!Number.isNaN(z) && z >= 100);

      if (ehOverlay && r.width >= 180 && r.height >= 160 && estaVisivelNaTela(curr)) {
        return curr;
      }
      curr = curr.parentElement;
    }
    return null;
  }

  function ehInputBuscaLookup(el) {
    if (!el || el.tagName !== "INPUT" || !estaVisivelNaTela(el)) return false;
    if (!encontrarContentorModalLookup(el)) return false;
    const tipo = norm(el.getAttribute("type") || "");
    if (tipo === "search") return true;
    const ph = norm(el.getAttribute("placeholder") || "");
    return (
      ph.includes("buscar") ||
      ph.includes("pesquisar") ||
      ph.includes("filtrar") ||
      ph.includes("digite para buscar")
    );
  }

  function esperar(ms) {
    return new Promise((r) => setTimeout(r, ms));
  }

  async function aguardarCondicao(fn, timeoutMs = 4500, intervaloMs = 200) {
    const inicio = Date.now();
    while (Date.now() - inicio < timeoutMs) {
      if (abortarExecucao) return null;
      const res = fn();
      if (res) return res;
      await esperar(intervaloMs);
    }
    return null;
  }

  async function aguardarDesaparecer(fn, timeoutMs = 4500, intervaloMs = 200) {
    const inicio = Date.now();
    while (Date.now() - inicio < timeoutMs) {
      if (!fn()) return true;
      await esperar(intervaloMs);
    }
    return !fn();
  }

  function simularCliqueReal(el) {
    if (!el) return;
    el.scrollIntoView({ block: "nearest" });
    const opts = { bubbles: true, cancelable: true, view: window };
    el.dispatchEvent(new PointerEvent("pointerdown", opts));
    el.dispatchEvent(new MouseEvent("mousedown", opts));
    el.dispatchEvent(new PointerEvent("pointerup", opts));
    el.dispatchEvent(new MouseEvent("mouseup", opts));
    el.click();
  }

  function dispararEventos(el) {
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
    el.dispatchEvent(new Event("blur", { bubbles: true }));
  }

  function setarValorReactAngular(el, valor) {
    const proto = el.tagName === "TEXTAREA" ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    const setter = Object.getOwnPropertyDescriptor(proto, "value")?.set;
    if (setter) setter.call(el, valor);
    else el.value = valor;
    dispararEventos(el);
  }

  function modalUploadRealEstaAberto() {
    return Array.from(document.querySelectorAll("h1, h2, h3, div, span, p")).some((el) => {
      if (el.children.length > 1) return false;
      if (!estaVisivelNaTela(el)) return false;
      return norm(el.innerText) === "documentos de destino";
    });
  }

  function modalLinkExternoEstaAberto() {
    return Array.from(document.querySelectorAll("h1, h2, h3, div, span, p")).some((el) => {
      if (el.children.length > 1) return false;
      if (!estaVisivelNaTela(el)) return false;
      return norm(el.innerText) === "link externo";
    });
  }

  async function fecharModalLinkExternoSeExistir(logFn) {
    if (!modalLinkExternoEstaAberto()) return false;

    const tituloLink = Array.from(document.querySelectorAll("h1, h2, h3, div, span")).find(
      (el) => el.children.length <= 1 && estaVisivelNaTela(el) && norm(el.innerText) === "link externo"
    );

    if (tituloLink) {
      let boxModal = tituloLink.parentElement;
      while (boxModal && boxModal.getBoundingClientRect().width < 280) {
        boxModal = boxModal.parentElement;
      }

      if (boxModal) {
        const mRect = boxModal.getBoundingClientRect();
        const btnFechar = Array.from(boxModal.querySelectorAll("button, [role='button'], svg, i, span"))
          .filter((el) => {
            if (el === tituloLink || el.contains(tituloLink)) return false;
            const r = el.getBoundingClientRect();
            return (
              r.width > 0 &&
              r.width <= 42 &&
              r.height > 0 &&
              r.height <= 42 &&
              r.top <= mRect.top + 65 &&
              r.left >= mRect.left + mRect.width * 0.7
            );
          })
          .sort((a, b) => b.getBoundingClientRect().left - a.getBoundingClientRect().left)[0];

        if (btnFechar) {
          simularCliqueReal(btnFechar);
          if (logFn) logFn("Modal [Link externo] fechado automaticamente.");
          await aguardarDesaparecer(modalLinkExternoEstaAberto, 2500);
          return true;
        }
      }
    }

    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    await aguardarDesaparecer(modalLinkExternoEstaAberto, 2000);
    return !modalLinkExternoEstaAberto();
  }

  function algumLookupModalEstaAberto() {
    return Array.from(document.querySelectorAll("input")).some((el) => ehInputBuscaLookup(el));
  }

  async function fecharLookupModalAberto(logFn) {
    for (let tentativa = 0; tentativa < 2; tentativa++) {
      const inputBusca = Array.from(document.querySelectorAll("input")).find((el) => ehInputBuscaLookup(el));
      if (!inputBusca) return;

      const containerModal = encontrarContentorModalLookup(inputBusca);
      if (containerModal) {
        const mRect = containerModal.getBoundingClientRect();
        const btnFechar = Array.from(containerModal.querySelectorAll("button, [role='button'], svg, i, span"))
          .filter((el) => {
            const r = el.getBoundingClientRect();
            return (
              r.width > 0 &&
              r.width <= 44 &&
              r.height > 0 &&
              r.height <= 44 &&
              r.top <= mRect.top + 75 &&
              r.left >= mRect.left + mRect.width * 0.65
            );
          })
          .sort((a, b) => b.getBoundingClientRect().left - a.getBoundingClientRect().left)[0];

        if (btnFechar) {
          simularCliqueReal(btnFechar);
          if (logFn && tentativa === 0) logFn("Janela de selecao fechada automaticamente.");
          await aguardarDesaparecer(algumLookupModalEstaAberto, 1800);
          if (!algumLookupModalEstaAberto()) return;
        }
      }

      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
      await aguardarDesaparecer(algumLookupModalEstaAberto, 1500);
      if (!algumLookupModalEstaAberto()) return;
    }
  }

  function popupUpgradeRealEstaAberto() {
    return Array.from(document.querySelectorAll("h1, h2, h3, div, span")).some((el) => {
      if (el.children.length > 1) return false;
      if (!estaVisivelNaTela(el)) return false;
      if (norm(el.innerText) !== "upgrade") return false;
      let box = el.parentElement;
      while (box && box.getBoundingClientRect().width < 320) box = box.parentElement;
      return Boolean(box && box.getBoundingClientRect().height > 120);
    });
  }

  async function fecharPopupUpgradeSeExistir(logFn) {
    if (!popupUpgradeRealEstaAberto()) return false;

    const tituloUpgrade = Array.from(document.querySelectorAll("h1, h2, h3, div, span")).find((el) => {
      if (el.children.length > 1) return false;
      return estaVisivelNaTela(el) && norm(el.innerText) === "upgrade";
    });

    if (!tituloUpgrade) return false;

    let boxModal = tituloUpgrade.parentElement;
    while (boxModal && boxModal.getBoundingClientRect().width < 320) {
      boxModal = boxModal.parentElement;
    }

    if (boxModal) {
      const btnX = Array.from(boxModal.querySelectorAll("button, [role='button'], svg, i, span"))
        .filter((el) => {
          if (el === tituloUpgrade || el.contains(tituloUpgrade)) return false;
          const r = el.getBoundingClientRect();
          return (
            r.width > 0 &&
            r.width <= 40 &&
            r.height > 0 &&
            r.height <= 40 &&
            r.top < tituloUpgrade.getBoundingClientRect().bottom + 20
          );
        })
        .sort((a, b) => b.getBoundingClientRect().left - a.getBoundingClientRect().left)[0];

      if (btnX) {
        simularCliqueReal(btnX);
        if (logFn) logFn("Popup [Upgrade] fechado automaticamente.");
        await esperar(500);
        return true;
      }
    }
    return false;
  }

  function modalAbrirProcessoEstaAberto() {
    if (modalUploadRealEstaAberto()) return true;
    return Array.from(document.querySelectorAll("h1, h2, h3, div, span, label")).some((el) => {
      if (el.tagName === "BUTTON" || el.closest("button")) return false;
      if (el.children.length > 2) return false;
      if (!estaVisivelNaTela(el)) return false;
      const t = limparIconesTexto(el.innerText);
      return t === "abrir processo";
    });
  }

  async function abrirModalProcessoAutomaticamente(logFn) {
    await fecharModalLinkExternoSeExistir(logFn);
    await fecharPopupUpgradeSeExistir(logFn);
    if (algumLookupModalEstaAberto()) await fecharLookupModalAberto(logFn);
    if (modalAbrirProcessoEstaAberto()) return true;

    const encontrarBotaoTextoAbrir = () => {
      const candidatos = Array.from(document.querySelectorAll("button, a, [role='button'], div, span")).filter((el) => {
        if (el.children.length > 3) return false;
        const r = el.getBoundingClientRect();
        if (r.width < 55 || r.height < 22 || r.height > 75) return false;
        if (r.top < 75 && r.left > window.innerWidth * 0.70) return false;

        const t = limparIconesTexto(el.innerText);
        const aria = limparIconesTexto(el.getAttribute("aria-label") || el.getAttribute("title") || "");
        return (
          t === "abrir processo" ||
          t === "novo processo" ||
          t === "iniciar processo" ||
          aria === "abrir processo"
        );
      });
      return candidatos.sort((a, b) => a.children.length - b.children.length)[0] || null;
    };

    let btnAbrir = encontrarBotaoTextoAbrir();
    if (btnAbrir) {
      logFn("Clicando em [+ Abrir processo]...");
      simularCliqueReal(btnAbrir);
      if (await aguardarCondicao(modalAbrirProcessoEstaAberto, 4000)) return true;
    }

    const iconesBarraEsquerda = Array.from(
      document.querySelectorAll("button, a, [role='button'], li, div")
    ).filter((el) => {
      const r = el.getBoundingClientRect();
      if (r.left > 65 || r.top < 70) return false;
      if (r.width < 18 || r.width > 60 || r.height < 18 || r.height > 60) return false;
      return el.querySelector("svg, i, img") !== null || el.children.length === 0;
    });

    const unicosBarra = iconesBarraEsquerda
      .filter((el) => !iconesBarraEsquerda.some((outro) => outro !== el && el.contains(outro)))
      .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);

    const btnMaisLateral =
      unicosBarra.find((el) => {
        const meta = norm((el.getAttribute("aria-label") || "") + " " + (el.getAttribute("title") || ""));
        return meta.includes("abrir") || meta.includes("novo") || meta.includes("processo") || meta.includes("adicionar");
      }) || unicosBarra[unicosBarra.length - 1];

    if (btnMaisLateral) {
      logFn("Clicando no botao [+] da barra lateral...");
      simularCliqueReal(btnMaisLateral);
      await esperar(600);

      if (await aguardarCondicao(modalAbrirProcessoEstaAberto, 3000)) return true;

      const itemMenuAbrir = await aguardarCondicao(encontrarBotaoTextoAbrir, 1500);
      if (itemMenuAbrir) {
        simularCliqueReal(itemMenuAbrir);
        if (await aguardarCondicao(modalAbrirProcessoEstaAberto, 3500)) return true;
      }
    }

    logFn("Nao foi possivel abrir a janela de processo automaticamente.");
    return false;
  }

  function encontrarCampoAposRotulo(rotulos, aceitarCaixaClicavel = false) {
    const alvos = rotulos.map(norm);
    const todos = Array.from(document.querySelectorAll("label, span, p, div, h4, h5"));

    const lbl = todos.find((el) => {
      if (el.children.length > 2) return false;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return false;
      const t = norm(el.innerText);
      return alvos.some((a) => t === a || (a.length >= 4 && t.startsWith(a)));
    });

    if (!lbl) return null;

    let container = lbl.parentElement;
    for (let nivel = 0; nivel < 6 && container; nivel++) {
      const inputs = Array.from(
        container.querySelectorAll("input:not([type='hidden']):not([type='checkbox']), textarea, select, [role='combobox']")
      ).filter((c) => {
        const r = c.getBoundingClientRect();
        return r.width > 0 && r.height > 0 && Boolean(lbl.compareDocumentPosition(c) & Node.DOCUMENT_POSITION_FOLLOWING);
      });

      if (inputs.length > 0) return inputs[0];

      if (aceitarCaixaClicavel) {
        const caixas = Array.from(container.querySelectorAll("div, button, span")).filter((c) => {
          if (c === lbl || c.contains(lbl)) return false;
          const r = c.getBoundingClientRect();
          const segueLabel = Boolean(lbl.compareDocumentPosition(c) & Node.DOCUMENT_POSITION_FOLLOWING);
          return segueLabel && r.width > 90 && r.height >= 26 && r.height <= 70;
        });
        if (caixas.length > 0) return caixas[0];
      }

      container = container.parentElement;
    }
    return null;
  }

  function preencherInputPorRotulo(rotulos, valor, logFn) {
    if (!valor) return { tentado: false, ok: true };
    const input = encontrarCampoAposRotulo(rotulos, false);
    if (!input || input.disabled) return { tentado: true, ok: false, motivo: `Campo [${rotulos[0]}] nao localizado` };

    let valorFinal = String(valor).trim();
    if (input.type === "date" && /^\d{2}\/\d{2}\/\d{4}$/.test(valorFinal)) {
      const [d, m, a] = valorFinal.split("/");
      valorFinal = `${a}-${m}-${d}`;
    }

    setarValorReactAngular(input, valorFinal);
    if (logFn) logFn(`Campo [${rotulos[0]}] -> ${valorFinal}`);
    return { tentado: true, ok: true, input, valorEsperado: valorFinal };
  }

  async function selecionarDropdownPorRotulo(rotulos, valorDesejado, logFn) {
    if (!valorDesejado) return false;

    const gatilho = await aguardarCondicao(() => encontrarCampoAposRotulo(rotulos, true), 4500);
    if (!gatilho) return false;

    await esperar(450);
    simularCliqueReal(gatilho);
    await esperar(600);

    if (gatilho.tagName === "INPUT" && !gatilho.readOnly) {
      setarValorReactAngular(gatilho, valorDesejado);
      await esperar(450);
    }

    const alvoNorm = norm(valorDesejado);

    const buscarOpcao = () => {
      const candidatos = Array.from(document.querySelectorAll("[role='option'], li, div, span")).filter((el) => {
        if (el === gatilho || el.contains(gatilho) || el.children.length > 2) return false;
        const r = el.getBoundingClientRect();
        if (r.width < 60 || r.height < 18 || r.height > 75) return false;
        if (r.top < 60) return false;
        const txt = norm(el.innerText);
        if (!txt || txt === "fluxo" || txt === "recentes" || txt === "abrir em lote") return false;
        return true;
      });

      return (
        candidatos.find((el) => norm(el.innerText) === alvoNorm) ||
        candidatos.find((el) => norm(el.innerText).includes(alvoNorm)) ||
        candidatos.find((el) => {
          const limpo = norm(el.innerText).replace(/\.{2,}$/, "").trim();
          return limpo.length >= 12 && alvoNorm.startsWith(limpo);
        }) ||
        candidatos.find((el) => alvoNorm.includes(norm(el.innerText)) && norm(el.innerText).length > 8)
      );
    };

    const item = await aguardarCondicao(buscarOpcao, 4000);
    if (item) {
      simularCliqueReal(item);
      if (logFn) logFn(`Selecionado [${rotulos[0]}] -> ${valorDesejado}`);
      await esperar(1200);
      return true;
    }

    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    if (logFn) logFn(`Opcao "${valorDesejado}" nao encontrada em [${rotulos[0]}].`);
    return false;
  }

  async function selecionarNoModalLookup(rotuloCampo, valorBusca, exato, logFn) {
    if (!valorBusca) return false;
    const campoGatilho = encontrarCampoAposRotulo([rotuloCampo], true);
    if (!campoGatilho || campoGatilho.disabled) return false;

    const valorAtualGatilho = norm(campoGatilho.value || campoGatilho.innerText || "");
    const alvoNorm = norm(valorBusca);
    if (valorAtualGatilho && (valorAtualGatilho === alvoNorm || valorAtualGatilho.includes(alvoNorm))) {
      if (algumLookupModalEstaAberto()) await fecharLookupModalAberto(logFn);
      return true;
    }

    simularCliqueReal(campoGatilho);
    await esperar(750);

    const inputBusca = Array.from(document.querySelectorAll("input")).find((el) => ehInputBuscaLookup(el));
    if (inputBusca && !exato) {
      setarValorReactAngular(inputBusca, valorBusca);
      await esperar(600);
    }

    const rotuloNorm = norm(rotuloCampo);

    const buscarLinha = (modoExato) => {
      const celulas = Array.from(document.querySelectorAll("td, tr, [role='row'], [role='gridcell'], div, span")).filter((el) => {
        if (el.children.length > 2) return false;
        if (!estaVisivelNaTela(el) || el.getBoundingClientRect().height > 75) return false;
        const t = norm(el.innerText);
        if (!t || t === rotuloNorm || t === "descricao" || t === "adicionar filtro") return false;
        return true;
      });
      return celulas.find((el) => {
        const t = norm(el.innerText);
        return modoExato ? t === alvoNorm : t === alvoNorm || t.includes(alvoNorm);
      });
    };

    let match = await aguardarCondicao(() => buscarLinha(exato), 2500);

    if (!match && inputBusca) {
      setarValorReactAngular(inputBusca, valorBusca);
      await esperar(550);
      match = await aguardarCondicao(() => buscarLinha(false), 2000);
    }

    if (match) {
      const linhaClicavel = match.closest("tr, [role='row']") || match;
      simularCliqueReal(linhaClicavel);
      await esperar(180);
      linhaClicavel.dispatchEvent(new MouseEvent("dblclick", { bubbles: true }));
      if (logFn) logFn(`Lookup [${rotuloCampo}] -> ${valorBusca}`);
      await aguardarDesaparecer(algumLookupModalEstaAberto, 2200);
      if (algumLookupModalEstaAberto()) await fecharLookupModalAberto(logFn);
      await esperar(350);
      return true;
    }

    if (logFn) logFn(`Opcao "${valorBusca}" nao encontrada em [${rotuloCampo}].`);
    await fecharLookupModalAberto(logFn);
    return false;
  }

  function base64ParaFile(anexo) {
    const bin = atob(anexo.base64);
    const arr = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return new File([arr], anexo.nome, { type: anexo.mime || "application/pdf" });
  }

  function mapearCaixasDestinoPortal() {
    const headerDest = Array.from(document.querySelectorAll("h1, h2, h3, div, span, p")).find(
      (el) => el.children.length <= 1 && norm(el.innerText) === "documentos de destino"
    );
    const btnConcluir = Array.from(document.querySelectorAll("button, [role='button']")).find(
      (el) => norm(el.innerText) === "concluir"
    );

    if (!headerDest) return { caixas: [], limiteDireitaX: window.innerWidth * 0.55 };

    const hRect = headerDest.getBoundingClientRect();
    const maxBottom = btnConcluir ? btnConcluir.getBoundingClientRect().top : window.innerHeight;

    const rotulosDest = Array.from(document.querySelectorAll("span, p, div, label")).filter((el) => {
      if (el.children.length > 1) return false;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return false;
      if (r.left < hRect.left - 30) return false;
      if (r.top <= hRect.bottom || r.bottom >= maxBottom) return false;
      const t = norm(el.innerText);
      return t.length >= 3 && !/^\d+$/.test(t) && t !== "documentos de destino" && t !== "concluir";
    });

    const caixas = [];
    const vistos = new Set();

    for (const rotuloEl of rotulosDest) {
      let cardBox = rotuloEl.parentElement;
      for (let i = 0; i < 4 && cardBox; i++) {
        const r = cardBox.getBoundingClientRect();
        if (
          r.width >= 130 &&
          r.width <= 520 &&
          r.height >= 45 &&
          r.height <= 190 &&
          !cardBox.contains(headerDest) &&
          (!btnConcluir || !cardBox.contains(btnConcluir))
        ) {
          break;
        }
        cardBox = cardBox.parentElement;
      }

      const alvoEl = cardBox || rotuloEl;
      if (!vistos.has(alvoEl)) {
        vistos.add(alvoEl);
        caixas.push({
          el: alvoEl,
          nome: norm(rotuloEl.innerText)
        });
      }
    }

    return { caixas, limiteDireitaX: hRect.left - 20 };
  }

  function resolverCaixaParaAnexo(anexo, caixasPortal) {
    if (!caixasPortal.length) return null;
    if (caixasPortal.length === 1) return caixasPortal[0];

    const destNorm = norm(anexo.destino);
    const sinonimos = {
      nfe: ["nfe", "nf-e", "nota fiscal", "danfe", "xml"],
      boleto: ["boleto", "fatura", "guia", "cobranca"],
      "comprovante de pagamento": ["comprovante", "pagamento", "recibo", "pix"],
      "email de autorizacao": ["email", "autorizacao", "aprovacao"],
      orcamento: ["orcamento", "cotacao", "proposta"],
      outros: ["outros", "documento", "anexo"]
    };

    const termosBusca = sinonimos[destNorm] || [destNorm];

    return (
      caixasPortal.find((c) => termosBusca.some((t) => c.nome === t || c.nome.includes(t))) ||
      caixasPortal.find((c) => c.nome.includes("outros") || c.nome.includes("documento")) ||
      caixasPortal[0]
    );
  }

  function encontrarCardArquivoNoModal(nomeArquivo, limiteDireitaX) {
    const prefixo = norm(nomeArquivo.slice(0, 14));
    const labelArq = Array.from(document.querySelectorAll("div, span, p")).find((el) => {
      if (el.children.length > 1) return false;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0 || r.left >= limiteDireitaX) return false;
      return norm(el.innerText).includes(prefixo);
    });

    if (!labelArq) return null;

    let cardEl = labelArq.parentElement;
    for (let i = 0; i < 4 && cardEl; i++) {
      const r = cardEl.getBoundingClientRect();
      if (
        r.width >= 60 &&
        r.width <= 240 &&
        r.height >= 65 &&
        r.height <= 260 &&
        !norm(cardEl.innerText).includes("organizar por nome")
      ) {
        return cardEl;
      }
      cardEl = cardEl.parentElement;
    }

    return labelArq;
  }

  async function vincularCardArquivoNaCaixa(nomeArquivo, caixaDestino, limiteDireitaX) {
    const cardArq = encontrarCardArquivoNoModal(nomeArquivo, limiteDireitaX);
    if (!cardArq || !caixaDestino || !caixaDestino.el) return false;

    const contadorAntes = norm(caixaDestino.el.innerText);

    simularCliqueReal(cardArq);
    await esperar(220);
    simularCliqueReal(caixaDestino.el);
    await esperar(300);

    if (norm(caixaDestino.el.innerText) === contadorAntes) {
      const dtDrag = new DataTransfer();
      dtDrag.effectAllowed = "all";
      cardArq.dispatchEvent(new DragEvent("dragstart", { bubbles: true, cancelable: true, dataTransfer: dtDrag }));
      await esperar(100);
      caixaDestino.el.dispatchEvent(new DragEvent("dragenter", { bubbles: true, cancelable: true, dataTransfer: dtDrag }));
      caixaDestino.el.dispatchEvent(new DragEvent("dragover", { bubbles: true, cancelable: true, dataTransfer: dtDrag }));
      await esperar(100);
      caixaDestino.el.dispatchEvent(new DragEvent("drop", { bubbles: true, cancelable: true, dataTransfer: dtDrag }));
      cardArq.dispatchEvent(new DragEvent("dragend", { bubbles: true, cancelable: true, dataTransfer: dtDrag }));
      await esperar(300);
    }

    if (norm(caixaDestino.el.innerText) === contadorAntes) {
      const chk = cardArq.querySelector("input[type='checkbox'], [role='checkbox']");
      if (chk) {
        simularCliqueReal(chk);
        await esperar(200);
        simularCliqueReal(caixaDestino.el);
        await esperar(300);
      }
    }

    return true;
  }

  async function abrirModalUploadInteligente(logFn) {
    if (modalUploadRealEstaAberto() || document.querySelector("input[type='file']")) return true;

    const candidatosTexto = Array.from(document.querySelectorAll("button, a, [role='button'], div, span")).filter((el) => {
      if (el.children.length > 4) return false;
      const r = el.getBoundingClientRect();
      if (r.width < 30 || r.height < 18 || r.height > 120) return false;
      const t = limparIconesTexto(el.innerText);
      const aria = limparIconesTexto(el.getAttribute("aria-label") || el.getAttribute("title") || "");
      return (
        t.includes("upload inteligente") ||
        aria.includes("upload inteligente") ||
        t.includes("anexar") ||
        aria.includes("anexar") ||
        t === "documentos"
      );
    });

    const btnTexto = candidatosTexto.sort((a, b) => a.children.length - b.children.length)[0];
    if (btnTexto) {
      btnTexto.scrollIntoView({ block: "center" });
      await esperar(250);
      simularCliqueReal(btnTexto);
      logFn("Abrindo janela de Upload Inteligente...");
      return Boolean(await aguardarCondicao(() => modalUploadRealEstaAberto() || document.querySelector("input[type='file']"), 2500));
    }

    return false;
  }

  async function anexarArquivosUploadInteligente(anexos, logFn) {
    if (!anexos || !anexos.length) return true;

    await fecharModalLinkExternoSeExistir(logFn);
    await fecharPopupUpgradeSeExistir(logFn);
    if (algumLookupModalEstaAberto()) await fecharLookupModalAberto(logFn);

    let inputFile = document.querySelector("input[type='file']");
    if (!inputFile && !modalUploadRealEstaAberto()) {
      await abrirModalUploadInteligente(logFn);
      inputFile = document.querySelector("input[type='file']");
    }

    if (!inputFile) {
      logFn("Upload Inteligente nao disponivel nesta tela; prosseguindo com preenchimento dos campos.");
      return true;
    }

    const jaTemArquivosNaTela = anexos.every((a) =>
      Array.from(document.querySelectorAll("div, span, p")).some(
        (el) => el.children.length <= 2 && norm(el.innerText).includes(norm(a.nome.slice(0, 14)))
      )
    );

    if (!jaTemArquivosNaTela) {
      const dt = new DataTransfer();
      anexos.forEach((a) => dt.items.add(base64ParaFile(a)));
      inputFile.files = dt.files;
      dispararEventos(inputFile);
      logFn(`${anexos.length} arquivo(s) carregado(s) no Upload Inteligente.`);
      await esperar(1000);
    }

    const mapeamento = await aguardarCondicao(() => {
      const m = mapearCaixasDestinoPortal();
      return m.caixas.length > 0 ? m : null;
    }, 3000);

    if (!mapeamento) {
      logFn("Nenhuma caixa de destino identificada no Upload Inteligente.");
      return false;
    }

    const { caixas: caixasPortal, limiteDireitaX } = mapeamento;

    if (caixasPortal.length === 1) {
      logFn(`Destino unico detectado (${caixasPortal[0].nome.toUpperCase()}). Vinculando todos os arquivos nele...`);
    }

    for (const anexo of anexos) {
      const caixaAlvo = resolverCaixaParaAnexo(anexo, caixasPortal);
      if (caixaAlvo) {
        const ok = await vincularCardArquivoNaCaixa(anexo.nome, caixaAlvo, limiteDireitaX);
        if (ok) {
          logFn(`Anexo "${anexo.nome}" -> ${caixaAlvo.nome.toUpperCase()}`);
        }
      }
    }

    if (caixasPortal.length === 1 && /00/.test(norm(caixasPortal[0].el.innerText))) {
      const lblQtd = Array.from(document.querySelectorAll("div, span, label")).find(
        (el) => el.children.length <= 2 && /^\d+\s*arquivos?$/.test(norm(el.innerText))
      );
      if (lblQtd && lblQtd.parentElement) {
        const chkTodos = lblQtd.parentElement.querySelector("input[type='checkbox'], [role='checkbox']");
        if (chkTodos) {
          simularCliqueReal(chkTodos);
          await esperar(250);
          simularCliqueReal(caixasPortal[0].el);
          await esperar(400);
        }
      }
    }

    const btnConcluir = await aguardarCondicao(
      () =>
        Array.from(document.querySelectorAll("button, [role='button']")).find(
          (el) => norm(el.innerText) === "concluir" && !el.disabled
        ),
      3500
    );

    if (!btnConcluir) {
      logFn("Botao [Concluir] permaneceu bloqueado; verifique o vinculo dos arquivos.");
      return false;
    }

    simularCliqueReal(btnConcluir);
    logFn("Clicando em [Concluir] no Upload Inteligente...");

    const btnOk = await aguardarCondicao(() => {
      const botoes = Array.from(document.querySelectorAll("button, [role='button'], a")).filter((el) => {
        if (el.disabled) return false;
        const r = el.getBoundingClientRect();
        if (r.width < 25 || r.height < 20) return false;
        return norm(el.innerText) === "ok";
      });
      return botoes[botoes.length - 1] || null;
    }, 8000);

    if (!btnOk) {
      logFn("Botao [OK] de confirmacao nao apareceu dentro do tempo limite.");
      return false;
    }

    await esperar(250);
    simularCliqueReal(btnOk);
    logFn("Confirmado [OK] no carregamento dos anexos.");

    await aguardarDesaparecer(modalUploadRealEstaAberto, 4000);
    await esperar(500);
    await fecharPopupUpgradeSeExistir(logFn);

    return true;
  }

  function preencherTodosOsCamposFormulario(dados, logFn) {
    const prev = dados.perguntas_previas || {};
    const fluxoNorm = norm(dados.fluxo || "");

    // Fluxo curto: Novos - Entrada de Novos no Estoque para logo nos campos de entrada
    if (fluxoNorm === "novos - entrada de novos no estoque") {
      preencherInputPorRotulo(["Data de recebimento"], prev.data_recebimento || dados.data_recebimento || dados.data_emissao, logFn);
      preencherInputPorRotulo(["Nfe de entrada", "Nfe"], prev.nfe_entrada || dados.nfe, logFn);
      if (logFn) logFn("Campos de entrada no estoque concluidos (parada configurada para este fluxo).");
      return;
    }
    if (dados.vencimento_mesmo_dia) {
      preencherCamposVencimentoParcelasMesmoDia(logFn);
    }

    // Fluxo especifico: Pagamento Taxas Emplacamento
    if (fluxoNorm === "pagamento taxas emplacamento") {
      preencherInputPorRotulo(["Nome do Cliente"], prev.nome_cliente || dados.fornecedor, logFn);
      preencherInputPorRotulo(["Chassi"], prev.chassi, logFn);
      preencherInputPorRotulo(["Valor*", "Valor"], dados.valor, logFn);
      preencherInputPorRotulo(["Linha Digitável de Boleto", "Linha Digitável do Boleto", "Linha Digitável"], prev.linha_digitavel || dados.linha_digitavel, logFn);
      preencherInputPorRotulo(["Vencimento"], prev.vencimento || dados.vencimento, logFn);
      preencherInputPorRotulo(["Tipo de Crédito", "Tipo de Credito"], prev.tipo_credito, logFn);
      if (logFn) logFn("Campos de taxas/emplacamento concluidos (parada configurada para este fluxo).");
      return;
    }

    preencherInputPorRotulo(["Nfe", "Nfe de entrada"], prev.nfe_entrada || dados.nfe, logFn);
    preencherInputPorRotulo(["N° da NF", "Nº da NF"], dados.nfe, logFn);
    preencherInputPorRotulo(["Nome do Cliente"], prev.nome_cliente, logFn);
    preencherInputPorRotulo(["Chassi"], prev.chassi, logFn);
    preencherInputPorRotulo(["Fornecedor", "Nome"], dados.fornecedor, logFn);
    preencherInputPorRotulo(["Cnpj/cpf", "Cpf/cnpj"], dados.cnpj_emit, logFn);
    preencherInputPorRotulo(["Valor*", "Valor"], dados.valor, logFn);
    preencherInputPorRotulo(["Vencimento"], prev.vencimento || dados.vencimento, logFn);
    preencherInputPorRotulo(["Data de Emissão", "Data Emissão"], dados.data_emissao, logFn);
    preencherInputPorRotulo(["Data de recebimento"], prev.data_recebimento || dados.data_recebimento || dados.data_emissao, logFn);
    preencherInputPorRotulo(["Mês de Referência", "Mes de Referencia"], dados.mes_referencia, logFn);
    preencherInputPorRotulo(["Descrição (do que Se Trata o Pagamento)", "Descrição"], dados.descricao, logFn);
    preencherInputPorRotulo(["Linha Digitável do Boleto", "Linha Digitável de Boleto", "Linha Digitável Boleto", "Linha Digitável"], prev.linha_digitavel || dados.linha_digitavel, logFn);
    preencherInputPorRotulo(["Tipo de Crédito", "Tipo de Credito"], prev.tipo_credito, logFn);
    preencherInputPorRotulo(["Conta Contábil"], dados.conta_contabil, logFn);
    preencherInputPorRotulo(["Rateio"], dados.rateio, logFn);
    if (deveExecutarCampo(dados, "dados_pagamento")) {
      preencherInputPorRotulo(["Dados para Pagamento"], dados.dados_pagamento || "Conforme documento anexo", logFn);
    }
    preencherInputPorRotulo(["Banco do Pagamento"], dados.banco_pagamento, logFn);
    preencherInputPorRotulo(["N° do Chamado", "Nº do Chamado"], dados.numero_chamado, logFn);
  }

  async function preencherLookupsVariaveisDoFormulario(dados, usouIniciar, logFn) {
    const prev = dados.perguntas_previas || {};

    await selecionarNoModalLookup("Empresa", dados.empresa, false, logFn);

    const tipoDocAlvo = dados.tipo_documento_portal || dados.subgrupo;
    if (tipoDocAlvo) {
      const tipoDocCampo = encontrarCampoAposRotulo(["Tipo de Documento"], true);
      if (tipoDocCampo) {
        await selecionarNoModalLookup("Tipo de Documento", tipoDocAlvo, false, logFn);
      } else if (!usouIniciar && dados.subgrupo) {
        await selecionarNoModalLookup("Tipo de Documento", dados.subgrupo, false, logFn);
      }
    }

    if (deveExecutarCampo(dados, "tipo_pessoa") && encontrarCampoAposRotulo(["Tipo de Pessoa"], true)) {
      let tipoPessoa = prev.tipo_pessoa || "";
      if (!tipoPessoa) {
        const docLimpo = (dados.cnpj_emit || "").replace(/\D/g, "");
        tipoPessoa = docLimpo.length === 11 ? "Pessoa Física" : "Pessoa Jurídica";
      }
      await selecionarNoModalLookup("Tipo de Pessoa", tipoPessoa, false, logFn);
    }

    if (deveExecutarCampo(dados, "compra_avulsa") && encontrarCampoAposRotulo(["Compra Avulsa?"], true)) {
      const isAvulsa =
        prev.compra_avulsa ||
        (/avulsa/i.test(`${dados.subgrupo || ""} ${dados.tipo_documento_portal || ""}`) ? "Sim" : "Não");
      await selecionarNoModalLookup("Compra Avulsa?", isAvulsa, false, logFn);
    }

    if (deveExecutarCampo(dados, "possui_usado_troca") && encontrarCampoAposRotulo(["Possui Usado na Troca?"], true)) {
      const comUsado =
        prev.possui_usado_troca ||
        (/com usado/i.test(`${dados.subgrupo || ""} ${dados.tipo_documento_portal || ""}`) ? "Sim" : "Não");
      await selecionarNoModalLookup("Possui Usado na Troca?", comUsado, false, logFn);
    }

    if (norm(dados.fluxo || "") === "novos - entrada de novos no estoque") {
      return;
    }

    if (encontrarCampoAposRotulo(["Parcelas de Vencimento"], true)) {
      await selecionarNoModalLookup("Parcelas de Vencimento", dados.parcelas || "1", true, logFn);
    }

    if (dados.tipo_pagamento && encontrarCampoAposRotulo(["Tipo de Pagamento"], true)) {
      await selecionarNoModalLookup("Tipo de Pagamento", dados.tipo_pagamento, true, logFn);
    }
  }

  function auditarIntegridadeFormulario(dados, anexosOk, logFn) {
    const falhas = [];
    const avisos = [];

    if (modalUploadRealEstaAberto()) {
      falhas.push("Janela Upload Inteligente ainda esta aberta");
    }
    if (modalLinkExternoEstaAberto()) {
      falhas.push("Janela Link externo ainda esta aberta na tela");
    }
    if (algumLookupModalEstaAberto()) {
      falhas.push("Janela de selecao ainda esta aberta na tela");
    }
    if (popupUpgradeRealEstaAberto()) {
      falhas.push("Popup Upgrade bloqueando a tela");
    }

    if (dados.anexos && dados.anexos.length > 0 && !anexosOk) {
      falhas.push("Anexos nao foram confirmados com sucesso");
    }

    const labelsObrigatorios = Array.from(document.querySelectorAll("label, span, p, div")).filter((el) => {
      if (el.children.length > 2) return false;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return false;
      const raw = (el.innerText || "").trim();
      return raw.endsWith("*") && raw.length >= 2 && raw.length <= 60;
    });

    for (const lbl of labelsObrigatorios) {
      const nomeCampo = (lbl.innerText || "").trim();
      const campo = encontrarCampoAposRotulo([nomeCampo], true);
      if (!campo || campo.disabled || campo.readOnly) continue;

      const valorAtual =
        campo.tagName === "INPUT" || campo.tagName === "TEXTAREA" || campo.tagName === "SELECT"
          ? (campo.value || "").trim()
          : (campo.innerText || "").trim();

      if (!valorAtual || norm(valorAtual).startsWith("selecione")) {
        if (norm(nomeCampo).startsWith("valor")) {
          avisos.push("Campo [Valor*] ficou em branco; informe o valor antes de enviar");
        } else {
          falhas.push(`Campo obrigatorio [${nomeCampo}] esta vazio`);
        }
      }
    }

    if (falhas.length > 0) {
      const resumoFalhas = falhas.join("; ");
      if (logFn) logFn(`BLOQUEIO DE SEGURANCA: ${resumoFalhas}.`);
      return { aprovado: false, motivo: resumoFalhas, avisos };
    }

    if (avisos.length > 0 && logFn) {
      logFn(`AVISO: ${avisos.join("; ")}.`);
    }

    if (logFn) logFn("AUDITORIA OK: Campos e anexos conferidos para envio.");
    return { aprovado: true, motivo: "", avisos };
  }

  async function executarProcessoUnico(dados, logFn) {
    const abriu = await abrirModalProcessoAutomaticamente(logFn);
    if (!abriu) return { ok: false, motivo: "Nao foi possivel abrir o formulario Abrir processo" };

    let usouIniciar = false;

    if (!modalUploadRealEstaAberto()) {
      const fluxoOk = await selecionarDropdownPorRotulo(["Fluxo", "Departamento / Fluxo"], dados.fluxo, logFn);
      if (!fluxoOk && encontrarCampoAposRotulo(["Fluxo"], true)) {
        return { ok: false, motivo: `Nao foi possivel selecionar o Fluxo "${dados.fluxo}"` };
      }

      usouIniciar = await selecionarDropdownPorRotulo(["Iniciar", "Subgrupo"], dados.subgrupo, logFn);

      await aguardarCondicao(
        () =>
          encontrarCampoAposRotulo(
            ["Valor", "Fornecedor", "Nome", "Nome do Cliente", "Vencimento", "Data de recebimento", "Empresa", "Tipo de Documento", "Tipo de Pessoa"],
            true
          ),
        4500
      );

      await preencherLookupsVariaveisDoFormulario(dados, usouIniciar, logFn);
      preencherTodosOsCamposFormulario(dados, logFn);
    }

    const anexosOk = await anexarArquivosUploadInteligente(dados.anexos, logFn);

    await fecharModalLinkExternoSeExistir(logFn);
    if (algumLookupModalEstaAberto()) await fecharLookupModalAberto(logFn);
    await esperar(400);

    await preencherLookupsVariaveisDoFormulario(dados, usouIniciar, logFn);
    preencherTodosOsCamposFormulario(dados, null);

    const auditoria = auditarIntegridadeFormulario(dados, anexosOk, logFn);
    if (!auditoria.aprovado) {
      return { ok: false, motivo: auditoria.motivo };
    }

    if (dados.auto_enviar) {
      await esperar(400);
      const btnSubmit = Array.from(document.querySelectorAll("button, [role='button']")).find((el) => {
        const r = el.getBoundingClientRect();
        if (r.width < 80 || r.height < 28 || r.top < window.innerHeight * 0.55) return false;
        const t = norm(el.innerText);
        return (t === "abrir processo" || t === "iniciar" || t === "enviar" || t === "finalizar") && !el.disabled;
      });

      if (!btnSubmit) {
        const msg = "Botao final [Abrir processo] indisponivel ou desabilitado";
        logFn(`BLOQUEIO DE SEGURANCA: ${msg}.`);
        return { ok: false, motivo: msg };
      }

      simularCliqueReal(btnSubmit);
      logFn("Clicando em [Abrir processo] para finalizar...");

      const fechou = await aguardarDesaparecer(modalAbrirProcessoEstaAberto, 8000);
      if (!fechou) {
        const msg = "Formulario permaneceu aberto apos clicar em Abrir processo (verifique alertas na tela)";
        logFn(`BLOQUEIO DE SEGURANCA: ${msg}.`);
        return { ok: false, motivo: msg };
      }

      logFn("VERIFICADO: Processo enviado e confirmado com sucesso no portal!");
      await esperar(1000);
    } else {
      logFn("VERIFICADO: Preenchimento e anexos conferidos. Clique em [Abrir processo] no portal para concluir.");
    }

    return { ok: true };
  }

  async function processarFilaEmSegundoPlano(fila) {
    abortarExecucao = false;
    const logs = [];

    const registrar = (msg, atual = 1, rodando = true, erroSeguranca = "") => {
      const linha = `[${new Date().toLocaleTimeString()}] ${msg}`;
      logs.push(linha);
      chrome.storage.local.set({
        execucaoStatus: {
          rodando,
          atual,
          total: fila.length,
          erroSeguranca,
          logs: logs.slice(-80)
        }
      });
    };

    for (let i = 0; i < fila.length; i++) {
      if (abortarExecucao) {
        registrar("Execucao interrompida pelo usuario.", i + 1, false);
        return;
      }

      registrar(`Processando ${i + 1}/${fila.length}...`, i + 1, true);
      const resultado = await executarProcessoUnico(fila[i], (m) => registrar(m, i + 1, true));

      if (!resultado.ok) {
        registrar(
          `Processo ${i + 1} INTERROMPIDO por seguranca: ${resultado.motivo}`,
          i + 1,
          false,
          `Bloqueado (${i + 1}/${fila.length}): ${resultado.motivo}`
        );
        return;
      }

      if (i < fila.length - 1 && !fila[i].auto_enviar) {
        registrar(
          `Processo ${i + 1} pronto para conferencia. Envie no portal ou ative o envio automatico para continuar a fila.`,
          i + 1,
          false
        );
        return;
      }
    }

    registrar(`Concluido e verificado! ${fila.length} processo(s) finalizado(s) com seguranca.`, fila.length, false);
  }

  chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
    if (msg.acao === "EXECUTAR_FILA_AUTONOMA") {
      processarFilaEmSegundoPlano(msg.fila || []);
      sendResponse({ ok: true });
      return true;
    }
    if (msg.acao === "ABORTAR_FILA") {
      abortarExecucao = true;
      sendResponse({ ok: true });
      return true;
    }
  });
}
function obterDataHojeBrContent() {
    const hoje = new Date();
    const dd = String(hoje.getDate()).padStart(2, "0");
    const mm = String(hoje.getMonth() + 1).padStart(2, "0");
    const aaaa = hoje.getFullYear();
    return `${dd}/${mm}/${aaaa}`;
  }

  function preencherCamposVencimentoParcelasMesmoDia(logFn) {
    const dataHoje = obterDataHojeBrContent();
    let preenchidos = 0;

    // 1. Campos de data/vencimento associados a parcelas ou vencimentos na tela
    const candidatos = Array.from(
      document.querySelectorAll(
        "input[type='date'], input[placeholder*='dd/mm' i], input[placeholder*='venc' i], input[name*='venc' i], input[id*='venc' i], input[name*='parcel' i], input[id*='parcel' i]"
      )
    );

    // 2. Também busca inputs próximos a rótulos/colunas que contenham "vencimento" ou "parcela"
    Array.from(document.querySelectorAll("label, th, span, div")).forEach((el) => {
      if (el.children.length > 3 || !estaVisivelNaTela(el)) return;
      const t = norm(el.innerText);
      if (t.includes("vencimento") || t.includes("dt venc") || t.includes("data venc")) {
        const container = el.closest("tr, .row, .form-group, [class*='parcela'], [class*='grid']") || el.parentElement;
        if (container) {
          container.querySelectorAll("input:not([type='hidden']):not([type='checkbox'])").forEach((inp) => {
            if (!candidatos.includes(inp)) candidatos.push(inp);
          });
        }
      }
    });

    candidatos.forEach((inp) => {
      if (!estaVisivelNaTela(inp) || inp.disabled || inp.readOnly) return;
      const valorAlvo =
        inp.type === "date"
          ? dataHoje.split("/").reverse().join("-")
          : dataHoje;

      if (inp.value !== valorAlvo) {
        setarValorReactAngular(inp, valorAlvo);
        preenchidos++;
      }
    });

    if (preenchidos > 0 && logFn) {
      logFn(`Vencimento das parcelas definido para hoje (${dataHoje}) em ${preenchidos} campo(s).`);
    }
    return preenchidos;
  }

  document.addEventListener(
    "click",
    (ev) => {
      const alvo = ev.target.closest("button, a, [role='button'], span");
      if (!alvo) return;
      const txt = norm(alvo.innerText || alvo.textContent || "");
      if (txt === "parcelar" || txt.includes("parcelar")) {
        setTimeout(() => preencherCamposVencimentoParcelasMesmoDia(null), 350);
        setTimeout(() => preencherCamposVencimentoParcelasMesmoDia(null), 900);
      }
    },
    true
  );