chrome.action.onClicked.addListener((tab) => {
  if (tab?.id && chrome.sidePanel?.open) {
    chrome.sidePanel.open({ tabId: tab.id });
  }
});

async function resolverAbaAlvo(tabIdInformado) {
  if (tabIdInformado) {
    try {
      const tab = await chrome.tabs.get(tabIdInformado);
      if (tab && tab.url && !tab.url.startsWith("chrome://") && !tab.url.startsWith("edge://")) {
        return tab.id;
      }
    } catch (_) {}
  }

  const abasPortal = await chrome.tabs.query({
    url: ["*://app.holmesdoc.io/*", "*://*.holmesdoc.io/*"]
  });
  if (abasPortal && abasPortal.length > 0) {
    const ativa = abasPortal.find((t) => t.active);
    return (ativa || abasPortal[0]).id;
  }

  const [abaAtiva] = await chrome.tabs.query({ active: true, currentWindow: true });
  return abaAtiva?.id || null;
}

async function despacharParaAba(tabId, mensagem) {
  const alvoId = await resolverAbaAlvo(tabId);
  if (!alvoId) {
    return { ok: false, erro: "Nenhuma aba valida do portal encontrada." };
  }

  return new Promise((resolve) => {
    chrome.tabs.sendMessage(alvoId, mensagem, { frameId: 0 }, async (resp) => {
      if (chrome.runtime.lastError) {
        try {
          await chrome.scripting.executeScript({
            target: { tabId: alvoId, allFrames: false },
            files: ["content.js"]
          });
          setTimeout(() => {
            chrome.tabs.sendMessage(alvoId, mensagem, { frameId: 0 }, (resp2) => {
              if (chrome.runtime.lastError) {
                resolve({ ok: false, erro: "Falha ao comunicar com a pagina. Atualize o portal (F5)." });
                return;
              }
              resolve(resp2 || { ok: true });
            });
          }, 400);
        } catch (err) {
          resolve({ ok: false, erro: err.message });
        }
      } else {
        resolve(resp || { ok: true });
      }
    });
  });
}

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (msg.acao === "INICIAR_FILA_SEGUNDO_PLANO") {
    const { tabId, fila } = msg;
    chrome.storage.local.set(
      {
        execucaoStatus: {
          rodando: true,
          atual: 1,
          total: fila.length,
          logs: [`[${new Date().toLocaleTimeString()}] Iniciando fila em segundo plano (${fila.length} processo(s))...`]
        }
      },
      async () => {
        const res = await despacharParaAba(tabId, {
          acao: "EXECUTAR_FILA_AUTONOMA",
          fila
        });
        sendResponse(res);
      }
    );
    return true;
  }

  if (msg.acao === "PARAR_FILA_SEGUNDO_PLANO") {
    despacharParaAba(msg.tabId, { acao: "ABORTAR_FILA" }).then(sendResponse);
    return true;
  }
});