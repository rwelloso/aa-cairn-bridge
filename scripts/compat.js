/**
 * AA-Cairn-Bridge
 *
 * Cairn Compatible não emite os data-attributes/flags que o handler genérico
 * do Automated Animations (aa-chatmessage.js) procura no createChatMessage,
 * então o AA nunca acha o item/token e nenhuma animação dispara.
 *
 * Em vez de tentar adivinhar isso a partir do HTML da chat card (frágil e
 * dependente de idioma, já que o texto é localizado), este módulo embrulha
 * Damage.rollWeaponDamage (module/damage.js do cairn-compatible), que já
 * recebe actor + itemName como argumentos limpos, e chama a API pública do
 * AA logo em seguida.
 */

Hooks.once("ready", async () => {
  if (game.system.id !== "cairn") return;

  if (!game.modules.get("autoanimations")?.active) {
    console.warn("AA-Cairn-Bridge | Automated Animations não está ativo. Nenhuma animação será disparada.");
    return;
  }

  const { Damage } = await import("/systems/cairn/module/damage.js");
  if (!Damage?.rollWeaponDamage) {
    console.warn("AA-Cairn-Bridge | Damage.rollWeaponDamage não encontrado. O cairn-compatible pode ter mudado de estrutura interna; a ponte precisa ser atualizada.");
    return;
  }

  const original = Damage.rollWeaponDamage;

  Damage.rollWeaponDamage = async function (actor, itemName, damageFormula) {
    const result = await original.apply(this, arguments);

    // ponytail: pega o primeiro token ativo do actor. Se o mesmo actor tiver
    // vários tokens na cena (ex: familiares, NPCs duplicados), pode animar o
    // token errado. Upgrade: resolver a partir do token controlado/da ficha
    // que originou a chamada, em vez de actor.getActiveTokens()[0].
    const token = actor?.getActiveTokens?.()[0];

    if (token && itemName) {
      window.AutomatedAnimations.playAnimation(
        token,
        { name: itemName },
        { targets: game.user.targets }
      );
    }

    return result;
  };

  console.log("AA-Cairn-Bridge | Pronto. Rolagens de dano do Cairn agora disparam o Automated Animations.");
});
