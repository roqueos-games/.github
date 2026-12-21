// Regras de texto da página da organização, sem efeito colateral: o readme.mjs gera com
// elas e o tests/pagina.test.mjs confere o README publicado com as mesmas.

// A descrição do jogo.json vira a frase da tabela: " - " vira vírgula, o nome do jogo no
// começo sai, primeira letra maiúscula e ponto final.
export function descricao(j, idioma) {
  const nome = j.nome[idioma];
  let d = j.descricao[idioma].trim().replace(/\s+-\s+/g, ", ");
  if (d.startsWith(`${nome}, `)) d = d.slice(nome.length + 2);
  d = d.charAt(0).toUpperCase() + d.slice(1);
  return /[.!?]$/.test(d) ? d : `${d}.`;
}
