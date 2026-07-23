# Changelog

## 1.1.0

- Adiciona `sequencer`, `socketlib` (obrigatórios) e `JB2A_DnD5e` (recomendado) em `relationships`, pra que o instalador de dependências do Foundry ofereça tudo junto ao instalar este módulo. / Adds `sequencer`, `socketlib` (required) and `JB2A_DnD5e` (recommended) to `relationships`, so Foundry's dependency installer offers everything together when installing this module.

## 1.0.0

- Primeira versão / Initial release.
- Embrulha `Damage.rollWeaponDamage` do cairn-compatible pra chamar `AutomatedAnimations.playAnimation()`. / Wraps cairn-compatible's `Damage.rollWeaponDamage` to call `AutomatedAnimations.playAnimation()`.
- Cobre rolagens de dano de arma (a única "ação de ataque" do Cairn). / Covers weapon damage rolls (the only "attack action" Cairn has).
