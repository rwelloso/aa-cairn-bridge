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

    // Cairn não manda o id do item pro clique do botão, só o nome (dataset.label),
    // então buscamos o Item real no actor por nome. Isso é necessário pra que o
    // autoanimations encontre a configuração por item (item.flags.autoanimations) —
    // um pseudo-item {name} não tem flags, então só um match no menu global
    // funcionaria, e a maioria dos usuários configura por item, não globalmente.
    // ponytail: se o actor tiver dois itens com o mesmo nome, pega o primeiro
    // encontrado. Upgrade: exigir nomes únicos de item ou usar id, se o
    // cairn-compatible passar a expor um no futuro.
    const realItem = actor?.items?.find((i) => i.name === itemName) ?? { name: itemName };

    if (token && itemName) {
      // Array.from() aqui é obrigatório: passar o Set de game.user.targets direto
      // aciona um bug de ordem de propriedades no próprio playAnimation() do
      // autoanimations (o "...options" no final sobrescreve a conversão pra Array
      // que ele mesmo tinha acabado de fazer), o que quebra a checagem de alvo em
      // traffic-cop.js e nunca toca a animação.
      window.AutomatedAnimations.playAnimation(
        token,
        realItem,
        { targets: Array.from(game.user.targets) }
      );
    }

    return result;
  };

  console.log("AA-Cairn-Bridge | Pronto. Rolagens de dano do Cairn agora disparam o Automated Animations.");
});
