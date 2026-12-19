// Official EOM 210511, team 5. Scores are as shown at each table (NS).
// Board, NS-table contract/declarer/lead/score, EW-table equivalent, signed team IMP.
export const winterGamesDay1 = [
  [1,"3♣+2","E","♠A",-150,"2♠-1","S","♦A",-50,-3],
  [2,"4♥","E","♠2",-420,"3♥","E","♠2",-140,-7],
  [3,"3ΧΑ+1","N","♠8",430,"3ΧΑ+2","S","♠Q",460,-1],
  [4,"4♠+1","W","♥7",-650,"4♠+1","W","♥7",-650,0],
  [5,"5♥X-4","E","♣A",800,"5♣+1","N","♥A",620,5],
  [6,"3♥-3","W","♦J",300,"4♥X-2","W","♠K",500,-5],
  [7,"2♥-1","S","♣5",-100,"2♦","N","♣Q",90,-5],
  [8,"6♠-1","N","♣K",-50,"4♠+1","N","♣K",450,-11],
  [9,"4♠X-1","N","♦5",-100,"4♠-2","N","♦5",-100,0],
  [10,"3♥+1","S","♦9",170,"3♠","W","♥6",-140,7],
  [11,"1ΧΑ-1","N","♦3",-50,"2♣-2","S","♥5",-100,2],
  [12,"3ΧΑ+4","S","♥4",720,"4♣+2","N","♦7",170,11],
  [13,"1ΧΑ+1","W","♣5",-120,"1ΧΑ","W","♣9",-90,-1],
  [14,"4♠-3","E","♥A",150,"3♣-1","W","♥8",50,3],
  [15,"4♥+1","S","♦K",650,"2♣+1","N","♦8",110,11],
  [16,"4♠-3","W","♣5",300,"3♠","W","♥A",-140,10],
  [17,"6♥X-3","W","♠7",500,"3ΧΑ+1","E","♠J",-430,14],
  [18,"3♣","W","♦Q",-110,"3♣+1","W","♦T",-130,1],
  [19,"4♥","N","♦Q",420,"2♣+1","S","♥8",110,7],
  [20,"3ΧΑ-1","W","♣3",100,"3ΧΑ+3","E","♥A",-690,13],
];

export function summarizeWinterBoards(rows) {
  const players = { N: "Νίκος", S: "Μιχάλης", E: "Βάννα", W: "Πέτρος" };
  const totals = Object.fromEntries(Object.keys(players).map(seat => [seat, { played: 0, made: 0 }]));
  for (const row of rows) {
    for (const offset of [1, 5]) {
      const contract = row[offset];
      const seat = row[offset + 1];
      if (!(offset === 1 ? "NS" : "EW").includes(seat)) continue;
      totals[seat].played++;
      if (!/-\d+$/.test(contract)) totals[seat].made++;
    }
  }
  return Object.entries(totals).map(([seat, count]) => ({ player: players[seat], ...count })).sort((a,b) => b.made / b.played - a.made / a.played);
}
