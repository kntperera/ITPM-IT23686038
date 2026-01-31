const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

test.describe.configure({ mode: 'serial' });
test.setTimeout(60000);

test.beforeAll(() => {
  const dir = path.join(__dirname, 'screenshots');
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

const scenarios = [
  {
    id: 'Pos_Fun_0001',
    type: 'Pos_Fun',
    input: 'mata paadham karanna oonee',
    expected: 'මට පාඩම් කරන්න ඕනෙ'
  },
   {
    id: 'Pos_Fun_0002',
    type: 'Pos_Fun',
    input: 'ayubovan! Kohomada mata oyaata udhav karanna puluvan',
    expected: 'අයුබොවන්! කොහොමද මට ඔයාට උදව් කරන්න පුලුවන්'
  },
   {
    id: 'Pos_Fun_0003',
    type: 'Pos_Fun',
    input: 'api eyaagen ahala balanava, bae kivvoth aaye enava',
    expected: 'අපි එයාගෙන් අහල බලනව, බැ කිව්වොත් ආයෙ එනව'
  },
   {
    id: 'Pos_Fun_0004',
    type: 'Pos_Fun',
    input: 'hayee paarak gahanna',
    expected: 'හයේ පාරක් ගහන්න'
  },
   {
    id: 'Pos_Fun_0005',
    type: 'Pos_Fun',
    input: 'mama heta paasael yanavaa',
    expected: 'මම හෙට පාසැල් යනවා'
  },
   {
    id: 'Pos_Fun_0006',
    type: 'Pos_Fun',
    input: 'mata loku sathutak thiyenava',
    expected: 'මට ලොකු සතුටක් තියෙනව'
  },
   {
    id: 'Pos_Fun_0007',
    type: 'Pos_Fun',
    input: 'machan oya potha poddak dhiyan',
    expected: 'මචන් ඔය පොත පොඩ්ඩක් දියන්'
  },
   {
    id: 'Pos_Fun_0008',
    type: 'Pos_Fun',
    input: 'mata badagini',
    expected: 'මට බඩගිනි'
  },
   {
    id: 'Pos_Fun_0009',
    type: 'Pos_Fun',
    input: 'ikmanata kaala enna',
    expected: 'ඉක්මනට කාල එන්න'
  
  },
  {
    id: 'Pos_Fun_0010',
    type: 'Pos_Fun',
    input: 'ayyaa adha enava',
    expected: 'අය්යා අද එනව'
  
  },
  {
    id: 'Pos_Fun_0011',
    type: 'Pos_Fun',
    input: 'samaavenna. mata paenak dhenna puluvandha?',
    expected: 'සමාවෙන්න. මට පැනක් දෙන්න පුලුවන්ද?'
  
  },
  {
    id: 'Pos_Fun_0012',
    type: 'Pos_Fun',
    input: 'oyaata puluvannam heta meeting ekat log venna',
    expected: 'ඔයාට පුලුවන්නම් හෙට meeting එකට් log වෙන්න'
  
  },
  {
    id: 'Pos_Fun_0013',
    type: 'Pos_Fun',
    input: 'mama udheta office gihin vaeda karanava',
    expected: 'මම උදෙට office ගිහින් වැඩ කරනව'
  
  },
  {
    id: 'Pos_Fun_0014',
    type: 'Pos_Fun',
    input: 'meka maage number eka. eeka liyaganna. 0719076879',
    expected: 'මෙක මාගෙ number එක. ඒක ලියගන්න. 0719076879'
  
  },
  {
    id: 'Pos_Fun_0015',
    type: 'Pos_Fun',
    input: 'mata oyaage ID number eka dhenna puluvandha',
    expected: 'මට ඔයාගෙ ID number එක දෙන්න පුලුවන්ද'
  
  },
  {
    id: 'Pos_Fun_0016',
    type: 'Pos_Fun',
    input: 'API eka vaeda karanne nae',
    expected: 'API එක වැඩ කරන්නේ නැ'
  
  },
  {
    id: 'Pos_Fun_0017',
    type: 'Pos_Fun',
    input: 'adha 10 AM Zoom meeting eka thiyenaa nisa oyaa kalin join venna',
    expected: 'අද 10 AM Zoom meeting එක තියෙනා නිස ඔයා කලින් join වෙන්න'
  
  },
  {
    id: 'Pos_Fun_0018',
    type: 'Pos_Fun',
    input: 'mata adha poddak kalin yanna puluvandha',
    expected: 'මට අද පොඩ්ඩක් කලින් යන්න පුලුවන්ද'
  
  },
  {
    id: 'Pos_Fun_0019',
    type: 'Pos_Fun',
    input: 'eyaala iiyee car ekak gaththaa',
    expected: 'එයාල ඊයේ car එකක් ගත්තා'
  
  },
  {
    id: 'Pos_Fun_0020',
    type: 'Pos_Fun',
    input: 'oyaa kohedha inne',
    expected: 'ඔයා කොහෙද ඉන්නේ'
  
  },
  {
    id: 'Pos_Fun_0021',
    type: 'Pos_Fun',
    input: 'adha vaessa',
    expected: 'adha vaessa'
  
  },
  {
    id: 'Pos_Fun_0022',
    type: 'Pos_Fun',
    input: 'hari',
    expected: 'හරි'
  
  },
  {
    id: 'Pos_Fun_0023',
    type: 'Pos_Fun',
    input: 'meeka eekata vadaa hodhayi',
    expected: 'මේක ඒකට වඩා හොදයි'
  
  },
  {
    id: 'Pos_Fun_0024',
    type: 'Pos_Fun',
    input: 'vamata dhaanna',
    expected: 'වමට දාන්න'
  
  },


  //Negative onces 

  {
    id: 'Neg_Fun_0001',
    type: 'Neg_Fun',
    input: 'suba dhawasak🙏',
    expected: 'සුබ දවසක්🙏'
  },
  {
    id: 'Neg_Fun_0002',
    type: 'Neg_Fun',
    input: 'adha udhae 8.30ta enna!!',
    expected: 'අද උදෙ 8.30ට එන්න!!'
  },

  {
    id: 'Neg_Fun_0003',
    type: 'Neg_Fun',
    input: 'isthuthi',
    expected: 'ස්තූතියි'
  },

  {
    id: 'Neg_Fun_0004',
    type: 'Neg_Fun',
    input: 'ka@@nn##na',
    expected: 'කන්න'
  },

  {
    id: 'Neg_Fun_0005',
    type: 'Neg_Fun',
    input: 'mama heta 2parak enavaa',
    expected: 'මම හෙට දෙපාරක් එනවා'
  },

  {
    id: 'Neg_Fun_0006',
    type: 'Neg_Fun',
    input: '1234567',
    expected: '1234567'
  },


  {
    id: 'Neg_Fun_0007',
    type: 'Neg_Fun',
    input: '<kasun>',
    expected: 'කසුන්'
  },

{
    id: 'Neg_Fun_0010',
    type: 'Neg_Fun',
    input: '<html>ahasa</html>',
    expected: '<html>අහස</html>'
  },

{
    id: 'Pos_UI_0001',
    type: 'Pos_UI',
    input: 'mama'
  }
];

test.beforeEach(async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', {
    waitUntil: 'domcontentloaded'
  });
});

for (const sc of scenarios) {
  test(sc.id, async ({ page }) => {
    console.log(`▶ Running ${sc.id}`);

    const inputBox = page.locator('textarea').first();
    const outputBox = page.locator('div.whitespace-pre-wrap').first();

    await expect(inputBox).toBeVisible({ timeout: 10000 });

    await inputBox.click();
    await inputBox.fill('');
    await inputBox.type(sc.input, { delay: 60 });

    // ✅ CORRECT WAIT
    await expect(outputBox).toContainText(/[\u0D80-\u0DFF]/, {
      timeout: 20000
    });

    const actualOutput = (await outputBox.innerText()).trim();
    console.log('OUTPUT:', actualOutput);

    await page.screenshot({
      path: `tests/screenshots/${sc.id}.png`,
      fullPage: true
    });

    if (sc.type === 'Pos_Fun') {
      expect(actualOutput).toContain(sc.expected);
    }

    if (sc.type === 'Neg_Fun') {
      expect(actualOutput.length).toBeGreaterThan(0);
    }

    if (sc.type === 'Pos_UI') {
      expect(actualOutput.length).toBeGreaterThan(0);
    }

    console.log(`✔ PASS ${sc.id}`);
  });
}
