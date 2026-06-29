/**
 * Foundry version compatibility helpers for v13/v14 API differences.
 */

export const FVTT = {
  get major() {
    return Number(game.version.split(".")[0]);
  },

  get isV14() {
    return this.major >= 14;
  }
};

/**
 * @param {jQuery|HTMLElement} html
 * @returns {jQuery}
 */
export function asJQuery(html) {
  return html instanceof jQuery ? html : $(html);
}

/**
 * @param {jQuery|HTMLElement} html
 * @returns {HTMLElement}
 */
export function asElement(html) {
  return html instanceof jQuery ? html[0] : html;
}

/**
 * @param {ActiveEffect} effect
 * @returns {string}
 */
export function getEffectName(effect) {
  return effect.name ?? effect.label;
}

/**
 * @param {ActiveEffect} effect
 * @returns {string}
 */
export function getEffectImage(effect) {
  return effect.img ?? effect.icon;
}

/**
 * @param {ActiveEffect} effect
 * @returns {boolean}
 */
export function isEffectDisabled(effect) {
  return effect.disabled ?? effect.data?.disabled ?? false;
}

/**
 * @param {Roll} roll
 * @returns {Promise<Roll>}
 */
export async function evaluateRoll(roll) {
  return roll.evaluate();
}
