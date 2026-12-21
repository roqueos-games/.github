// A página da organização (profile/) confere com o que o gerador diz que ela é: a vitrine,
// a lista de jogos de scripts/jogos.mjs, os ícones e as duas tabelas do README (pt e en).
// Roda sem gh e sem os repos clonados ao lado: só o que está neste repo.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { CAPA, ORG, SLUGS } from "../scripts/jogos.mjs";
import { CAMPOS, vitrine } from "../scripts/org.mjs";
import { descricao } from "../scripts/texto.mjs";

const VITRINE = JSON.parse(fs.readFileSync(path.join(ORG, "profile/vitrine.json"), "utf8"));
const README = fs.readFileSync(path.join(ORG, "profile/README.md"), "utf8");
const jogos = VITRINE.itens.filter((i) => i.tipo === "jogo");

test("a vitrine tem a forma que o gerador escreve", () => {
  assert.deepEqual(VITRINE, vitrine(VITRINE.itens, CAPA));
  assert.deepEqual(VITRINE.campos.jogo, CAMPOS);
});

test("os jogos da vitrine são os de scripts/jogos.mjs, e a capa só tem jogo da página", () => {
  assert.deepEqual(jogos.map((j) => j.repo).sort(), [...SLUGS].sort());
  for (const slug of CAPA) assert.ok(SLUGS.includes(slug), `capa com jogo fora da página: ${slug}`);
});

test("todo jogo tem ícone e linha nas duas tabelas, com a descrição da vitrine", () => {
  for (const j of jogos) {
    const icone = path.join(ORG, "profile/icones", `${j.repo}.png`);
    assert.ok(fs.existsSync(icone), `falta o ícone ${j.repo}.png`);
    for (const idioma of ["pt-BR", "en-US"]) {
      const manifesto = {
        nome: { [idioma]: j.valores[`nome.${idioma}`] },
        descricao: { [idioma]: j.valores[`descricao.${idioma}`] },
      };
      const linha = `[**${manifesto.nome[idioma]}**](https://github.com/roqueos-games/${j.repo}) | ${descricao(manifesto, idioma)} |`;
      assert.ok(README.includes(linha), `README sem a linha ${idioma} de ${j.repo}: ${linha}`);
    }
  }
});

test("todo ícone que o README usa existe em profile/icones", () => {
  const usados = [...README.matchAll(/profile\/icones\/([\w-]+\.png)/g)].map((m) => m[1]);
  assert.ok(usados.length > 0);
  for (const arquivo of usados) assert.ok(fs.existsSync(path.join(ORG, "profile/icones", arquivo)), arquivo);
});

test("descrição: vírgula no lugar do traço, sem o nome no começo, maiúscula e ponto", () => {
  const j = { nome: { "pt-BR": "Xis" }, descricao: { "pt-BR": "Xis - jogo de teste - rápido" } };
  assert.equal(descricao(j, "pt-BR"), "Jogo de teste, rápido.");
  const k = { nome: { "pt-BR": "Y" }, descricao: { "pt-BR": "termina com exclamação!" } };
  assert.equal(descricao(k, "pt-BR"), "Termina com exclamação!");
});
