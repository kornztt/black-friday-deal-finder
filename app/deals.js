// Deal Scout — the deals themselves.
// Every price below was checked on 2026-11-27 against the source named on
// each deal (a store announcement or a deals roundup that names the store).
// No price, product or link here was invented: if a source did not state a
// number, the deal is not in this file.

export const CHECKED_ON = '2026-11-27';

export const STORES = {
  amazon: { name: 'Amazon', color: '#ff9900' },
  bestbuy: { name: 'Best Buy', color: '#003da5' },
  walmart: { name: 'Walmart', color: '#0071dc' },
  target: { name: 'Target', color: '#cc0000' },
};

// id, name, store, category, sale, was, source, sourceDate, low (reported
// all-time / lowest-ever price), note (condition, gift card, exclusivity),
// compare (same product seen at another store, for the detail page).
export const DEALS = [
  {
    id: 'airpods-pro-3', name: 'Apple AirPods Pro 3', store: 'amazon',
    category: 'Audio', sale: 149.00, was: 249.00,
    link: 'https://www.amazon.com/s?k=apple+airpods+pro+3',
    source: 'CNN Underscored', sourceDate: 'Nov 25, 2026', low: true,
    note: 'Lowest price ever tracked; the only time below $169.',
    compare: 'Also $179 at Walmart and $149.99 at Best Buy — Amazon is the cheapest by $0.99.',
  },
  {
    id: 'dyson-v9', name: 'Dyson V9 Motorbar Cordless Vacuum', store: 'amazon',
    category: 'Home', sale: 270.00, was: 600.00,
    link: 'https://www.amazon.com/s?k=dyson+v9+motorbar+cordless+vacuum',
    source: 'CNN Underscored', sourceDate: 'Nov 25, 2026', low: true,
    note: 'Matches the lowest price ever, only the second time this year. Amazon-exclusive model.',
    compare: 'Amazon-exclusive model — no other store carries this exact vacuum.',
  },
  {
    id: 'ring-doorbell-2k', name: 'Ring Battery Doorbell 2K', store: 'amazon',
    category: 'Home', sale: 40.00, was: 100.00,
    link: 'https://www.amazon.com/s?k=ring+battery+doorbell+2k',
    source: 'GovtSchemes deal roundup', sourceDate: 'Nov 23, 2026', low: false,
    note: '60% off list price; the deepest cut on any doorbell this week.',
    compare: '',
  },
  {
    id: 'samsung-frame-65', name: 'Samsung The Frame 65-inch Smart TV (2025)', store: 'amazon',
    category: 'TV', sale: 897.96, was: 1497.99,
    link: 'https://www.amazon.com/s?k=samsung+the+frame+65+inch+smart+tv+2025',
    source: 'GovtSchemes deal roundup', sourceDate: 'Nov 23, 2026', low: false,
    note: '$600 off the list price on the 2025 Frame.',
    compare: '',
  },
  {
    id: 'beats-studio-pro', name: 'Beats Studio Pro Wireless Headphones', store: 'amazon',
    category: 'Audio', sale: 139.95, was: 299.99,
    link: 'https://www.amazon.com/s?k=beats+studio+pro+wireless+headphones',
    source: 'Medium deal roundup', sourceDate: 'Nov 19, 2026', low: false,
    note: 'More than half off list price.',
    compare: '',
  },
  {
    id: 'jbl-tour-pro-3', name: 'JBL Tour Pro 3 Wireless Earbuds', store: 'amazon',
    category: 'Audio', sale: 170.00, was: 330.00,
    link: 'https://www.amazon.com/s?k=jbl+tour+pro+3',
    source: 'TrendThread Black Friday roundup', sourceDate: 'Nov 18, 2026', low: true,
    note: 'A new all-time low, down from $330.',
    compare: '',
  },
  {
    id: 'marshall-acton-3', name: 'Marshall Acton III Bluetooth Speaker', store: 'amazon',
    category: 'Audio', sale: 169.99, was: 299.99,
    link: 'https://www.amazon.com/s?k=marshall+acton+iii+bluetooth+speaker',
    source: 'Medium deal roundup', sourceDate: 'Nov 19, 2026', low: false,
    note: '43% off list price.',
    compare: '',
  },
  {
    id: 'roborock-qrevo-2-pro', name: 'Roborock Qrevo 2 Pro Robot Vacuum & Mop', store: 'amazon',
    category: 'Home', sale: 449.99, was: 799.99,
    link: 'https://www.amazon.com/s?k=roborock+qrevo+2+pro+robot+vacuum',
    source: 'Medium deal roundup', sourceDate: 'Nov 19, 2026', low: false,
    note: '$350 off list price on the new model.',
    compare: '',
  },
  {
    id: 'macbook-air-13', name: 'Apple MacBook Air 13-inch Laptop', store: 'bestbuy',
    category: 'Computing', sale: 1049.00, was: 1299.00,
    link: 'https://www.bestbuy.com/site/searchpage.jsp?st=apple+macbook+air+13-inch+laptop',
    source: 'Best Buy (official announcement)', sourceDate: 'Nov 17, 2026', low: false,
    note: 'Best Buy lists $250 off in its official Black Friday sale.',
    compare: '',
  },
  {
    id: 'tcl-65-s4cf', name: 'TCL 65-inch S4CF Series 4K Fire TV', store: 'bestbuy',
    category: 'TV', sale: 229.99, was: 469.99,
    link: 'https://www.bestbuy.com/site/searchpage.jsp?st=tcl+65-inch+s4cf+4k+fire+tv',
    source: 'Best Buy (official announcement)', sourceDate: 'Nov 17, 2026', low: false,
    note: 'A doorbuster: $240 off, the cheapest 65-inch 4K TV in the sale.',
    compare: '',
  },
  {
    id: 'hp-omnibook-5', name: 'HP Omnibook 5 14-inch 2K OLED Touchscreen Laptop', store: 'bestbuy',
    category: 'Computing', sale: 449.99, was: 799.99,
    link: 'https://www.bestbuy.com/site/searchpage.jsp?st=hp+omnibook+5+14+2k+oled+laptop',
    source: 'Best Buy (official announcement)', sourceDate: 'Nov 17, 2026', low: false,
    note: 'A doorbuster: $350 off an OLED touchscreen laptop.',
    compare: '',
  },
  {
    id: 'sony-wh1000xm5', name: 'Sony WH-1000XM5 Noise Cancelling Headphones', store: 'bestbuy',
    category: 'Audio', sale: 169.99, was: 398.00,
    link: 'https://www.bestbuy.com/site/searchpage.jsp?st=sony+wh-1000xm5+headphones',
    source: 'Best Buy (official announcement)', sourceDate: 'Nov 17, 2026', low: false,
    note: 'Best Buy lists $229 off; also $169.99 at other trackers this week.',
    compare: '',
  },
  {
    id: 'lg-b6e-oled-55', name: 'LG 55-inch B6E OLED AI 4K Smart TV', store: 'bestbuy',
    category: 'TV', sale: 699.99, was: 1399.99,
    link: 'https://www.bestbuy.com/site/searchpage.jsp?st=lg+55-inch+b6e+oled+4k+tv',
    source: 'ComicBook Best Buy roundup', sourceDate: 'Nov 13, 2026', low: false,
    note: 'Half price on an OLED panel.',
    compare: '',
  },
  {
    id: 'meta-quest-3s', name: 'Meta Quest 3S 256GB VR Headset', store: 'bestbuy',
    category: 'Gaming', sale: 382.49, was: 449.99,
    link: 'https://www.bestbuy.com/site/searchpage.jsp?st=meta+quest+3s+256gb',
    source: 'ComicBook Best Buy roundup', sourceDate: 'Nov 13, 2026', low: false,
    note: 'Plus a free $50 Best Buy gift card with the headset.',
    compare: '',
  },
  {
    id: 'acer-chromebook-514', name: 'Acer Chromebook Plus 514 Touchscreen Laptop', store: 'walmart',
    category: 'Computing', sale: 319.00, was: 599.99,
    link: 'https://www.walmart.com/search?q=acer+chromebook+plus+514',
    source: 'Letters from Miss Jade', sourceDate: 'Nov 21, 2026', low: false,
    note: 'Nearly half off a touchscreen Chromebook.',
    compare: '',
  },
  {
    id: 'samsung-crystal-65', name: 'Samsung 65-inch Crystal UHD 4K Smart TV', store: 'walmart',
    category: 'TV', sale: 298.00, was: 378.00,
    link: 'https://www.walmart.com/search?q=samsung+65+inch+crystal+uhd+4k+tv',
    source: 'Aktualita Black Friday roundup', sourceDate: 'Nov 25, 2026', low: false,
    note: 'Walmart rollback: $80 off the 65-inch Crystal UHD.',
    compare: '',
  },
  {
    id: 'toniebox-2', name: 'tonies Toniebox 2 Starter Set', store: 'walmart',
    category: 'Toys', sale: 99.97, was: 149.99,
    link: 'https://www.walmart.com/search?q=toniebox+2+starter+set',
    source: 'Topsave Black Friday page', sourceDate: 'Nov 27, 2026', low: false,
    note: 'A third off the screen-free audio player for kids.',
    compare: '',
  },
  {
    id: 'noco-gbx75', name: 'NOCO Boost X GBX75 2500A Jump Starter', store: 'walmart',
    category: 'Home', sale: 187.96, was: 249.95,
    link: 'https://www.walmart.com/search?q=noco+boost+x+gbx75+jump+starter',
    source: 'Topsave Black Friday page', sourceDate: 'Nov 27, 2026', low: false,
    note: '$61.99 off the lithium jump starter.',
    compare: '',
  },
  {
    id: 'ipad-a16', name: 'Apple iPad A16 11-inch (128GB)', store: 'target',
    category: 'Computing', sale: 399.99, was: 449.99,
    link: 'https://www.target.com/s?searchTerm=apple+ipad+a16+11-inch',
    source: 'Letters from Miss Jade', sourceDate: 'Nov 21, 2026', low: false,
    note: 'Only $50 off — a small cut, and Amazon has it for $399.',
    compare: 'Amazon lists the same iPad for $399 — $0.99 cheaper than Target.',
  },
  {
    id: 'lego-munchlax', name: 'LEGO Pokemon Munchlax', store: 'target',
    category: 'Toys', sale: 41.99, was: 69.99,
    link: 'https://www.target.com/s?searchTerm=lego+pokemon+munchlax',
    source: 'Letters from Miss Jade', sourceDate: 'Nov 21, 2026', low: false,
    note: '40% off the Pokemon set; Target lists LEGO sets up to 40% off.',
    compare: '',
  },
  {
    id: 'bambu-a1-mini', name: 'Bambu Lab A1 Mini 3D Printer', store: 'target',
    category: 'Home', sale: 199.99, was: 219.99,
    link: 'https://www.target.com/s?searchTerm=bambu+lab+a1+mini+3d+printer',
    source: 'Letters from Miss Jade', sourceDate: 'Nov 21, 2026', low: false,
    note: 'Only 9% off — a routine small cut, not a doorbuster.',
    compare: '',
  },
  {
    id: 'epson-ecotank-2900', name: 'Epson EcoTank ET-2900 Printer', store: 'target',
    category: 'Computing', sale: 199.99, was: 239.99,
    link: 'https://www.target.com/s?searchTerm=epson+ecotank+et-2900',
    source: 'Letters from Miss Jade', sourceDate: 'Nov 21, 2026', low: false,
    note: '17% off the ink-tank printer.',
    compare: '',
  },
];

export const CATEGORIES = ['Audio', 'TV', 'Computing', 'Home', 'Gaming', 'Toys'];

export function discountPct(deal) {
  return Math.round((1 - deal.sale / deal.was) * 100);
}

export function dollarsSaved(deal) {
  return deal.was - deal.sale;
}

export function money(n) {
  return '$' + n.toFixed(2).replace(/\.00$/, '');
}
