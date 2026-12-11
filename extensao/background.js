chrome.action.onClicked.addListener((tab) => {
  chrome.sidePanel.open({ tabId: tab.id });
});

async function despacharParaAba(tabId, mensagem) {
  return new Promise((resolve) => {
    chrome.tabs.sendMessage(tabId, mensagem, async (resp) => {
      if (chrome.runtime.lastError) {
        try {
          await chrome.scripting.executeScript({
            target: { tabId },
            files: ["content.js"]
          });
          setTimeout(() => {
            chrome.tabs.sendMessage(tabId, mensagem, (resp2) => {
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

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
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