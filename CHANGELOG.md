# Changelog

## 1.2.0

- Corrige a ponte para usar o Item real do actor (`actor.items.find`) em vez de um pseudo-item só com `name`, permitindo que o autoanimations encontre a configuração feita por item (`item.flags.autoanimations`), não só a do menu global. / Fixes the bridge to use the actor's real Item (`actor.items.find`) instead of a name-only pseudo-item, so autoanimations can find per-item configuration (`item.flags.autoanimations`), not just the global menu.
- Corrige o envio de `targets` como `Array` em vez de `Set`. Passar o `Set` direto disparava um bug de ordem de propriedades no próprio `playAnimation()` do autoanimations, que sobrescrevia sua própria conversão pra Array e quebrava a checagem de alvo em `traffic-cop.js`. / Fixes sending `targets` as an `Array` instead of a `Set`. Passing the raw `Set` triggered a property-ordering bug in autoanimations' own `playAnimation()`, which overwrote its own Array conversion and broke the has-a-target check in `traffic-cop.js`.

## 1.1.0

- Adiciona `sequencer`, `socketlib` (obrigatórios) e `JB2A_DnD5e` (recomendado) em `relationships`, pra que o instalador de dependências do Foundry ofereça tudo junto ao instalar este módulo. / Adds `sequencer`, `socketlib` (required) and `JB2A_DnD5e` (recommended) to `relationships`, so Foundry's dependency installer offers everything together when installing this module.

## 1.0.0

- Primeira versão / Initial release.
- Embrulha `Damage.rollWeaponDamage` do cairn-compatible pra chamar `AutomatedAnimations.playAnimation()`. / Wraps cairn-compatible's `Damage.rollWeaponDamage` to call `AutomatedAnimations.playAnimation()`.
- Cobre rolagens de dano de arma (a única "ação de ataque" do Cairn). / Covers weapon damage rolls (the only "attack action" Cairn has).
