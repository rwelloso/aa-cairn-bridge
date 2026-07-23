# AA-Cairn-Bridge

Módulo pequeno que liga o [Cairn Compatible](https://github.com/rwelloso/cairn-compatible) ao
[Automated Animations](https://github.com/theripper93/autoanimations). Sem fork, sem build, sem
dependências novas — só uma ponte de ~40 linhas usando a API pública do Automated Animations.

Small module that bridges [Cairn Compatible](https://github.com/rwelloso/cairn-compatible) with
[Automated Animations](https://github.com/theripper93/autoanimations). No fork, no build step, no
new dependencies — just a ~40-line bridge using Automated Animations' public API.

## Por que isso existe / Why this exists

[#por-que-isso-existe--why-this-exists](#por-que-isso-existe--why-this-exists)

O Cairn Compatible cria as chat cards de dano só com um `speaker` e um `flavor` de texto simples —
sem `data-item-uuid`, `data-actor-id` nem flags. O handler genérico do Automated Animations
(`aa-chatmessage.js`) depende exatamente desses dados pra achar o item/token, então nunca encontra
nada e nenhuma animação dispara.

Cairn Compatible builds its damage chat cards with only a `speaker` and a plain-text `flavor` — no
`data-item-uuid`, `data-actor-id`, or flags. Automated Animations' generic handler
(`aa-chatmessage.js`) depends on exactly that data to find the item/token, so it never finds
anything and no animation fires.

Este módulo embrulha `Damage.rollWeaponDamage` (que já recebe `actor` e `itemName` como argumentos
limpos) e chama `AutomatedAnimations.playAnimation()` logo depois, em vez de tentar adivinhar os
dados a partir do HTML da chat card.

This module wraps `Damage.rollWeaponDamage` (which already receives `actor` and `itemName` as
clean arguments) and calls `AutomatedAnimations.playAnimation()` right after, instead of trying to
guess the data from the chat card's HTML.

## O que cobre / What it covers

[#o-que-cobre--what-it-covers](#o-que-cobre--what-it-covers)

- Rolagens de dano de arma (`Damage.rollWeaponDamage`) — a única "ação de ataque" que o Cairn rola,
  já que é um sistema rules-light sem roll de acerto separado.
- Weapon damage rolls (`Damage.rollWeaponDamage`) — the only "attack action" Cairn rolls, since it's
  a rules-light system with no separate to-hit roll.

Não cobre / Does not cover: magias, cicatrizes, saves — o Cairn não trata essas ações como "uso de
item" com nome de arma, então não há o que casar no Automatic Recognition do AA. / spells, scars,
saves — Cairn doesn't treat those as "weapon item use", so there's nothing for AA's Automatic
Recognition to match against.

## Instalação / Installation

[#instalação--installation](#instalação--installation)

No Foundry, **Add-on Modules** → **Install Module**, cole o manifesto / paste the manifest:

```
https://github.com/rwelloso/aa-cairn-bridge/releases/latest/download/module.json
```



O Foundry vai perguntar se você quer instalar as dependências junto (`autoanimations`, `sequencer`,
`socketlib` e o pacote gratuito de animações `JB2A_DnD5e`) — aceite todas. Se você já tem o
`jb2a_patreon` (pago, via Patreon), ele também funciona; não precisa dos dois. / Foundry will ask if
you want to install the dependencies together (`autoanimations`, `sequencer`, `socketlib`, and the
free animation pack `JB2A_DnD5e`) — accept all of them. If you already have `jb2a_patreon` (paid, via
Patreon), that works too; you don't need both.

Ative tudo num mundo com o sistema `cairn`, e configure as animações normalmente no menu de
Automatic Recognition do Automated Animations, casando pelo nome do item (ex: "Adaga", "Espada"). /
Enable everything in a world running the `cairn` system, and configure animations as usual in
Automated Animations' Automatic Recognition menu, matching by item name (e.g. "Dagger", "Sword").

## Verificação manual / Manual verification

[#verificação-manual--manual-verification](#verificação-manual--manual-verification)

Não há harness headless pro Foundry, então o "teste" aqui é manual: / There's no headless harness
for Foundry, so the "test" here is manual:

1. Configure uma animação pra um item no Automatic Recognition (ex: "Adaga" → alguma animação
   JB2A). / Configure an animation for an item in Automatic Recognition (e.g. "Dagger" → any JB2A
   animation).
2. Abra o console (F12) e confirme a mensagem `AA-Cairn-Bridge | Pronto...`. / Open the console
   (F12) and confirm the `AA-Cairn-Bridge | Pronto...` message.
3. Selecione um alvo, role o dano da arma pela ficha do personagem. / Target a token, roll weapon
   damage from the character sheet.
4. A animação deve tocar do token de origem até o alvo. / The animation should play from the source
   token to the target.

Se não aparecer nada no console e nenhuma animação tocar, confira se `autoanimations` está ativo e
se `game.system.id` é `cairn` (sistemas derivados com outro id não são detectados). / If nothing
shows in the console and no animation plays, check that `autoanimations` is active and that
`game.system.id` is `cairn` (derivative systems with a different id aren't detected).

## Limitações conhecidas / Known limitations

[#limitações-conhecidas--known-limitations](#limitações-conhecidas--known-limitations)

- `actor.getActiveTokens()[0]` pega o primeiro token ativo do actor na cena. Se o mesmo actor tiver
  múltiplos tokens na cena, pode animar o token errado. / `actor.getActiveTokens()[0]` grabs the
  actor's first active token on the scene. If the same actor has multiple tokens on the scene, it
  may animate the wrong one.
- Depende da assinatura atual de `Damage.rollWeaponDamage(actor, itemName, damageFormula)`. Se o
  cairn-compatible renomear ou reestruturar essa função, a ponte para de funcionar silenciosamente
  até uma atualização (o módulo avisa no console se a função não existir mais, mas não tenta se
  adaptar sozinho). / Depends on the current signature of
  `Damage.rollWeaponDamage(actor, itemName, damageFormula)`. If cairn-compatible renames or
  restructures that function, the bridge stops working until updated (the module warns in the
  console if the function is gone, but doesn't attempt to self-adapt).

## Publicando / Publishing

[#publicando--publishing](#publicando--publishing)

Não há build step — é JS puro; o CI só empacota. / No build step — plain JS; CI just packages it.

1. Suba este repositório pro GitHub (`rwelloso/aa-cairn-bridge`).
2. Edite `url` no `module.json` pra apontar pro repositório real (só esse campo — `manifest`,
   `download` e `version` são preenchidos automaticamente pelo workflow a cada release). / Edit
   `url` in `module.json` to point at the real repository (only that field — `manifest`, `download`
   and `version` are filled automatically by the workflow on each release).
3. Crie uma tag/release no GitHub (ex: `v1.0.0`). O workflow em
   `.github/workflows/release.yml` builda `module.json`/`module.zip` com os links corretos e anexa
   na release automaticamente. / Create a tag/release on GitHub (e.g. `v1.0.0`). The workflow in
   `.github/workflows/release.yml` builds `module.json`/`module.zip` with the correct links and
   attaches them to the release automatically.
4. A partir daí, o link de manifesto do topo deste README já funciona pra qualquer pessoa instalar.
   / From then on, the manifest link at the top of this README works for anyone to install.

## Créditos / Credits

[#créditos--credits](#créditos--credits)

- [Cairn Compatible](https://github.com/rwelloso/cairn-compatible) por rwelloso, fork de
  [Cairn-FoundryVTT](https://github.com/yochaigal/Cairn-FoundryVTT) por Yochai Gal.
- [Automated Animations](https://github.com/theripper93/autoanimations) por theripper93/Otigon.

Este módulo não é afiliado a nenhum dos dois projetos. / This module is not affiliated with either
project.
