// Korean Lotto 6/45: Complete frequency data from Round 1 to 1215 (2002-12-07 ~ 2026-03-14)
// Source: lottolyzer.com historical analysis
// Format: { number: [winning_count, bonus_count, total_count] }
const LOTTO_FULL_FREQ = {
  1:[135,19,154], 2:[117,27,144], 3:[132,29,161], 4:[123,28,151], 5:[119,21,140],
  6:[133,27,160], 7:[135,24,159], 8:[128,16,144], 9:[113,22,135], 10:[131,25,156],
  11:[128,24,152], 12:[150,26,176], 13:[146,26,172], 14:[130,24,154], 15:[134,25,159],
  16:[136,27,163], 17:[131,26,157], 18:[137,25,162], 19:[126,23,149], 20:[137,27,164],
  21:[124,29,152],22:[115,26,141],23:[115,24,139],24:[139,28,167],25:[109,27,136],
  26:[128,27,155],27:[140,28,168],28:[125,26,151],29:[120,22,142],30:[126,24,150],
  31:[133,25,158],32:[121,25,146],33:[138,26,164],34:[142,26,168],35:[122,26,148],
  36:[121,24,145],37:[123,24,147],38:[144,25,169],39:[123,23,146],40:[130,23,153],
  41:[115,25,140],42:[117,25,142],43:[132,25,157],44:[126,24,150],45:[136,27,163]
};

// Total rounds analyzed
const LOTTO_TOTAL_ROUNDS = 1253;

// Pre-computed sorted rankings
const LOTTO_HOT_NUMS = Object.entries(LOTTO_FULL_FREQ)
  .sort((a, b) => b[1][0] - a[1][0])
  .map(e => parseInt(e[0]));

const LOTTO_COLD_NUMS = Object.entries(LOTTO_FULL_FREQ)
  .sort((a, b) => a[1][0] - b[1][0])
  .map(e => parseInt(e[0]));

// Hot bonus numbers
const LOTTO_HOT_BONUS = Object.entries(LOTTO_FULL_FREQ)
  .sort((a, b) => b[1][1] - a[1][1])
  .map(e => parseInt(e[0]));

// Pre-computed top co-occurring pairs (recent 51 rounds, auto-updated by GitHub Actions)
// Format: { pair: [a, b], count: N }
const LOTTO_TOP_PAIRS = [
  {pair:[27,38],count:7},{pair:[18,38],count:6},{pair:[27,36],count:6},{pair:[16,23],count:6},{pair:[9,19],count:5},{pair:[23,27],count:5},{pair:[16,24],count:5},{pair:[9,24],count:5},{pair:[16,31],count:5},{pair:[37,40],count:5},{pair:[15,19],count:5},{pair:[3,42],count:5},{pair:[13,28],count:5},{pair:[7,9],count:5},{pair:[16,32],count:4},{pair:[16,41],count:4},{pair:[9,44],count:4},{pair:[23,28],count:4},{pair:[1,28],count:4},{pair:[2,16],count:4},{pair:[27,42],count:4},{pair:[38,42],count:4},{pair:[8,42],count:4},{pair:[16,28],count:4},{pair:[22,28],count:4},{pair:[4,32],count:4},{pair:[28,42],count:4},{pair:[32,42],count:4},{pair:[13,18],count:4},{pair:[13,38],count:4}
];
