// Korean Number Practice - Loriana (Lesson #8)
// 4 units × 10 exercises = 40 total. $1 ≈ ₩1,500

var APP_DATA = {
  units: [
    {
      id: 'numbers', title: 'Numbers', icon: '\uD83D\uDD22',
      desc: 'Korean \u2192 type the digit', color: '#4F7CFF', type: 'input',
      exercises: [
        { q: '\uC624\uB9CC', a: 50000, h: '\uC624(5) \u00d7 \uB9CC(10,000)' },
        { q: '\uC774\uC5B5', a: 200000000, h: '\uC774(2) \u00d7 \uC5B5(100,000,000)' },
        { q: '\uC0BC\uB9CC', a: 30000, h: '\uC0BC(3) \u00d7 \uB9CC(10,000)' },
        { q: '\uCC9C\uB9CC', a: 10000000, h: '\uCC9C(1,000) \u00d7 \uB9CC = 10 million' },
        { q: '\uBC31\uB9CC', a: 1000000, h: '\uBC31(100) \u00d7 \uB9CC = 1 million' },
        { q: '\uAD6C\uB9CC', a: 90000, h: '\uAD6C(9) \u00d7 \uB9CC(10,000)' },
        { q: '\uC624\uC2ED\uC5B5', a: 5000000000, h: '\uC624\uC2ED(50) \u00d7 \uC5B5 = 5 billion' },
        { q: '\uC0BC\uBC31\uB9CC', a: 3000000, h: '\uC0BC\uBC31(300) \u00d7 \uB9CC = 3 million' },
        { q: '\uC77C\uC870', a: 1000000000000, h: '\uC870 = 1,000,000,000,000 (1 trillion)' },
        { q: '\uC774\uC5B5 \uC0BC\uCC9C\uB9CC', a: 230000000, h: '2\uC5B5 + 3,000\uB9CC = 230,000,000' }
      ]
    },
    {
      id: 'money', title: 'Money', icon: '\uD83D\uDCB0',
      desc: 'Prices & conversion ($1\u2248\u20A91,500)', color: '#22C55E', type: 'input',
      exercises: [
        { q: '\uCEE4\uD53C \uD55C \uC794: \uC624\uCC9C \uC6D0', a: 5000, h: '\uC624\uCC9C = 5,000' },
        { q: '\uB178\uD2B8\uBD81: \uBC31\uC624\uC2ED\uB9CC \uC6D0', a: 1500000, h: '150 \u00d7 \uB9CC = 1,500,000' },
        { q: '$100 \u2248 ___\uC6D0', a: 150000, h: '$100 \u00d7 1,500 = 150,000\uC6D0' },
        { q: '\uD0DD\uC2DC\uBE44: \uC0BC\uB9CC \uC624\uCC9C \uC6D0', a: 35000, h: '3\uB9CC + 5\uCC9C = 35,000' },
        { q: '$1,000 \u2248 ___\uC6D0', a: 1500000, h: '$1,000 \u00d7 1,500 = \uBC31\uC624\uC2ED\uB9CC \uC6D0' },
        { q: '\uC544\uD30C\uD2B8 \uC804\uC138: \uC624\uC5B5 \uC6D0', a: 500000000, h: '5 \u00d7 \uC5B5 = 500,000,000' },
        { q: 'KTX \uD2F0\uCF13: \uC624\uB9CC \uAD6C\uCC9C \uC6D0', a: 59000, h: '5\uB9CC + 9\uCC9C = 59,000' },
        { q: '$10,000 \u2248 ___\uC6D0', a: 15000000, h: '$10K \u00d7 1,500 = \uCC9C\uC624\uBC31\uB9CC \uC6D0' },
        { q: '\uC5F0\uBD09: \uC624\uCC9C\uB9CC \uC6D0', a: 50000000, h: '5,000 \u00d7 \uB9CC = 50,000,000' },
        { q: '\uACB0\uD63C \uBE44\uC6A9: \uC0BC\uCC9C\uB9CC \uC6D0', a: 30000000, h: '3,000 \u00d7 \uB9CC = 30,000,000' }
      ]
    },
    {
      id: 'sentences1', title: 'Sentences I', icon: '\uD83D\uDCD6',
      desc: 'Daily life & expenses', color: '#8B5CF6', type: 'understand',
      exercises: [
        { q: '\uC774 \uAC00\uBC29\uC740 \uC624\uB9CC \uC6D0\uC774\uC5D0\uC694.', en: 'This bag is 50,000 won.', n: '\uAC00\uBC29 = bag' },
        { q: '\uC624\uB298 \uC810\uC2EC\uC740 \uB9CC \uC774\uCC9C \uC6D0\uC774\uC5C8\uC5B4\uC694.', en: 'Today\'s lunch was 12,000 won.', n: '\uC810\uC2EC = lunch' },
        { q: '\uD578\uB4DC\uD3F0 \uC694\uAE08\uC774 \uB9E4\uB2EC \uCE60\uB9CC \uC6D0\uC774\uC5D0\uC694.', en: 'The phone bill is 70,000 won per month.', n: '\uC694\uAE08 = fee, \uB9E4\uB2EC = every month' },
        { q: '\uC6D4\uC138\uAC00 \uC624\uC2ED\uB9CC \uC6D0\uC774\uC5D0\uC694.', en: 'Monthly rent is 500,000 won.', n: '\uC6D4\uC138 = monthly rent' },
        { q: '\uC774 \uB178\uD2B8\uBD81\uC740 \uBC31\uC624\uC2ED\uB9CC \uC6D0\uC774\uC5D0\uC694.', en: 'This laptop is 1,500,000 won.', n: '\uB178\uD2B8\uBD81 = laptop' },
        { q: '\uD55C\uAD6D \uCD5C\uC800\uC784\uAE08\uC740 \uC2DC\uAC04\uB2F9 \uB9CC \uC6D0 \uC815\uB3C4\uC608\uC694.', en: 'Korea\'s minimum wage is about 10,000 won/hour.', n: '\uCD5C\uC800\uC784\uAE08 = minimum wage, \uC2DC\uAC04\uB2F9 = per hour' },
        { q: '\uBE44\uD589\uAE30 \uD2F0\uCF13\uC774 \uBC31\uC774\uC2ED\uB9CC \uC6D0\uC774\uC5D0\uC694.', en: 'The plane ticket is 1,200,000 won.', n: '\uBE44\uD589\uAE30 = airplane' },
        { q: '\uC11C\uC6B8 \uC544\uD30C\uD2B8 \uAC00\uACA9\uC774 \uC2ED\uC5B5 \uC6D0\uC774\uC5D0\uC694.', en: 'A Seoul apartment costs 1 billion won.', n: '\uC544\uD30C\uD2B8 = apartment, \uAC00\uACA9 = price' },
        { q: '\uC5EC\uD589 \uACBD\uBE44\uB85C \uC624\uBC31\uB9CC \uC6D0\uC744 \uC900\uBE44\uD588\uC5B4\uC694.', en: 'I prepared 5,000,000 won for travel.', n: '\uACBD\uBE44 = expenses, \uC900\uBE44\uD558\uB2E4 = to prepare' },
        { q: '\uACB0\uD63C\uC2DD \uBE44\uC6A9\uC774 \uC0BC\uCC9C\uB9CC \uC6D0\uC774\uC5C8\uC5B4\uC694.', en: 'The wedding cost 30,000,000 won.', n: '\uACB0\uD63C\uC2DD = wedding ceremony' }
      ]
    },
    {
      id: 'sentences2', title: 'Sentences II', icon: '\uD83D\uDCDD',
      desc: 'Business & finance', color: '#F97316', type: 'understand',
      exercises: [
        { q: '\uADF8 \uD68C\uC0AC\uC758 \uB9E4\uCD9C\uC774 \uC774\uBC31\uC5B5 \uC6D0\uC774\uC5D0\uC694.', en: 'That company\'s revenue is 20 billion won.', n: '\uD68C\uC0AC = company, \uB9E4\uCD9C = revenue' },
        { q: '\uD68C\uC0AC\uC5D0 \uC0BC\uC5B5 \uC6D0\uC744 \uD22C\uC790\uD588\uC5B4\uC694.', en: 'I invested 300 million won in the company.', n: '\uD22C\uC790\uD558\uB2E4 = to invest' },
        { q: '\uC0BC\uC131\uC758 \uC2DC\uAC00\uCD1D\uC561\uC774 \uC0AC\uBC31\uC870 \uC6D0\uC774\uC5D0\uC694.', en: 'Samsung\'s market cap is 400 trillion won.', n: '\uC2DC\uAC00\uCD1D\uC561 = market capitalization' },
        { q: '\uD55C\uAD6D\uC758 GDP\uB294 \uC57D \uC774\uCC9C\uC870 \uC6D0\uC774\uC5D0\uC694.', en: 'Korea\'s GDP is about 2,000 trillion won.', n: 'GDP = \uAD6D\uB0B4\uCD1D\uC0DD\uC0B0' },
        { q: '\uC21C\uC790\uC0B0 \uC0BC\uC2ED\uC5B5 \uC6D0\uC774\uBA74 \uD55C\uAD6D \uC0C1\uC704 1%\uC608\uC694.', en: 'Net assets of 3 billion won = Korea\'s top 1%.', n: '\uC21C\uC790\uC0B0 = net assets, \uC0C1\uC704 = upper/top' },
        { q: '\uADFC\uB85C\uC218\uC775\uC740 \uB0B4\uAC00 \uC77C\uD574\uC11C \uBC84\uB294 \uB3C8\uC774\uC5D0\uC694.', en: 'Earned income is money I make by working.', n: '\uADFC\uB85C\uC218\uC775 = earned income' },
        { q: '\uBC30\uB2F9\uC740 \uD68C\uC0AC\uAC00 \uD22C\uC790\uC790\uC5D0\uAC8C \uC774\uC775\uC744 \uB098\uB220 \uC8FC\uB294 \uAC70\uC608\uC694.', en: 'Dividends are when a company shares profits.', n: '\uBC30\uB2F9 = dividend, \uC774\uC775 = profit' },
        { q: '\uC2A4\uD0C0\uD2B8\uC5C5\uC774 \uCE60\uC2ED\uC5B5 \uC6D0\uC758 \uD22C\uC790\uB97C \uBC1B\uC558\uC5B4\uC694.', en: 'The startup received 7 billion won investment.', n: '\uC2A4\uD0C0\uD2B8\uC5C5 = startup' },
        { q: '\uAD6D\uAC00 \uC608\uC0B0\uC774 \uC721\uBC31\uC624\uC2ED\uC870 \uC6D0\uC774\uC5D0\uC694.', en: 'The national budget is 650 trillion won.', n: '\uC608\uC0B0 = budget' },
        { q: '\uBD80\uB3D9\uC0B0\uC740 \uC9D1\uC774\uB098 \uAC74\uBB3C\uCC98\uB7FC \uC6C0\uC9C1\uC77C \uC218 \uC5C6\uB294 \uC790\uC0B0\uC774\uC5D0\uC694.', en: 'Real estate is immovable property like houses.', n: '\uBD80\uB3D9\uC0B0 = real estate, \uC790\uC0B0 = assets' }
      ]
    }
  ],
  numberChart: [
    { kr: '\uB9CC', val: '10,000', en: 'ten thousand' },
    { kr: '\uC2ED\uB9CC', val: '100,000', en: 'hundred thousand' },
    { kr: '\uBC31\uB9CC', val: '1,000,000', en: '1 million' },
    { kr: '\uCC9C\uB9CC', val: '10,000,000', en: '10 million' },
    { kr: '\uC5B5', val: '100,000,000', en: '100 million' },
    { kr: '\uC2ED\uC5B5', val: '1,000,000,000', en: '1 billion' },
    { kr: '\uBC31\uC5B5', val: '10,000,000,000', en: '10 billion' },
    { kr: '\uCC9C\uC5B5', val: '100,000,000,000', en: '100 billion' },
    { kr: '\uC870', val: '1,000,000,000,000', en: '1 trillion' }
  ],
  conversionChart: [
    { usd: '$1K', krw: '~150\uB9CC \uC6D0' },
    { usd: '$10K', krw: '~1,500\uB9CC \uC6D0' },
    { usd: '$100K', krw: '~1.5\uC5B5 \uC6D0' },
    { usd: '$1M', krw: '~15\uC5B5 \uC6D0' },
    { usd: '$10M', krw: '~150\uC5B5 \uC6D0' },
    { usd: '$100M', krw: '~1,500\uC5B5 \uC6D0' },
    { usd: '$1B', krw: '~1.5\uC870 \uC6D0' }
  ]
};
