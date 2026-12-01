const trickValues = { C: 20, D: 20, H: 30, S: 30 };

export function isVulnerable(vulnerability, side) {
  if (vulnerability === "All" || vulnerability === "Both") return true;
  if (vulnerability === "None") return false;
  return vulnerability === side;
}

export function scoreContract({ level, denomination, declarerSide, tricks, vulnerability, doubled = 0 }) {
  if (!Number.isInteger(level) || level < 1 || level > 7) throw new Error("invalid level");
  if (!["C", "D", "H", "S", "NT"].includes(denomination)) throw new Error("invalid denomination");
  if (!["NS", "EW"].includes(declarerSide)) throw new Error("invalid declarer side");
  if (!Number.isInteger(tricks) || tricks < 0 || tricks > 13) throw new Error("invalid tricks");
  if (![0, 1, 2].includes(doubled)) throw new Error("doubled must be 0, 1 or 2");
  const vulnerable = isVulnerable(vulnerability, declarerSide);
  const required = level + 6;
  let declarerScore;
  if (tricks < required) {
    const down = required - tricks;
    if (doubled === 0) declarerScore = -down * (vulnerable ? 100 : 50);
    else {
      let penalty;
      if (vulnerable) penalty = 200 + Math.max(0, down - 1) * 300;
      else penalty = down === 1 ? 100 : down === 2 ? 300 : down === 3 ? 500 : 500 + (down - 3) * 300;
      declarerScore = -penalty * (doubled === 2 ? 2 : 1);
    }
  } else {
    const multiplier = doubled === 0 ? 1 : doubled === 1 ? 2 : 4;
    const base = denomination === "NT" ? 40 + (level - 1) * 30 : level * trickValues[denomination];
    const contractPoints = base * multiplier;
    const over = tricks - required;
    const overPoints = doubled === 0
      ? over * (denomination === "C" || denomination === "D" ? 20 : 30)
      : over * (vulnerable ? 200 : 100) * (doubled === 2 ? 2 : 1);
    const gameOrPartscore = contractPoints >= 100 ? (vulnerable ? 500 : 300) : 50;
    const slam = level === 6 ? (vulnerable ? 750 : 500) : level === 7 ? (vulnerable ? 1500 : 1000) : 0;
    const insult = doubled === 1 ? 50 : doubled === 2 ? 100 : 0;
    declarerScore = contractPoints + overPoints + gameOrPartscore + slam + insult;
  }
  return declarerSide === "NS" ? declarerScore : -declarerScore;
}

export function sideForDeclarer(declarer) {
  if (["N", "S", "NS"].includes(declarer)) return "NS";
  if (["E", "W", "EW"].includes(declarer)) return "EW";
  throw new Error(`invalid declarer ${declarer}`);
}
