<<<<<<< HEAD
function getAbilityModifier(score) {
  return Math.floor((score - 10) / 2);
}

function getProficiencyBonus(level) {
  return Math.ceil(level / 4) + 1;
}

function rollDie(sides) {
  return Math.floor(Math.random() * sides) + 1;
}

function parseDiceRoll(formula) {
  // Handles "1d8", "2d6", etc.
  const parts = formula.split('d');
  const numDice = parseInt(parts[0]);
  const sides = parseInt(parts[1]);
  let total = 0;
  let rolls = [];
  for (let i = 0; i < numDice; i++) {
    const r = rollDie(sides);
    rolls.push(r);
    total += r;
  }
  return { total, rolls, formula };
}

function getAttackBonus(character, weapon) {
  const abilityMod = getAbilityModifier(character.abilities[weapon.attackAbility]);
  const profBonus = weapon.proficient ? getProficiencyBonus(character.level) : 0;
  return abilityMod + profBonus;
}

function getDamageBonus(character, weapon) {
  return getAbilityModifier(character.abilities[weapon.damageAbility]);
=======
function getAbilityModifier(score) {
  return Math.floor((score - 10) / 2);
}

function getProficiencyBonus(level) {
  return Math.ceil(level / 4) + 1;
}

function rollDie(sides) {
  return Math.floor(Math.random() * sides) + 1;
}

function parseDiceRoll(formula) {
  // Handles "1d8", "2d6", etc.
  const parts = formula.split('d');
  const numDice = parseInt(parts[0]);
  const sides = parseInt(parts[1]);
  let total = 0;
  let rolls = [];
  for (let i = 0; i < numDice; i++) {
    const r = rollDie(sides);
    rolls.push(r);
    total += r;
  }
  return { total, rolls, formula };
}

function getAttackBonus(character, weapon) {
  const abilityMod = getAbilityModifier(character.abilities[weapon.attackAbility]);
  const profBonus = weapon.proficient ? getProficiencyBonus(character.level) : 0;
  return abilityMod + profBonus;
}

function getDamageBonus(character, weapon) {
  return getAbilityModifier(character.abilities[weapon.damageAbility]);
>>>>>>> 51b88b7c7f214c7f2a2b85aed4162d05f47543ec
}