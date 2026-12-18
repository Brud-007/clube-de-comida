// ===== Google Apps Script (abre a folha → Extensões → Apps Script) =====
// A folha tem de ter um separador "Pedidos" com o cabeçalho:
// id | data | nome | email | telefone | prato | mensagem | estado
function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  const s = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Pedidos');
  s.appendRow([d.id, d.data, d.nome, d.email, d.telefone, d.prato, d.mensagem, d.estado]);
  return ContentService.createTextOutput('ok');
}
