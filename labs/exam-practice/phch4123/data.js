/* Kompas exam practice: PHCH 4123 (DPH 51) question data.
   Built from the topics in the C51 final exam papers (Units 7–9: alcohols, carbonyl compounds,
   carboxylic acids and derivatives). Every item is a variation, never a copy.
   Section 1 steps: { q, type, ..., h1, h2, rev? }. Types: pick, multi, nums, sci, sel, order.
   Revise links: [explainer key, page]. U9 has no explainer yet: its second value names the notes topic.
   Answers are checked in the page; they are never shown. */
window.EP = {
  set: 'phch4123-c51',
  course: 'PHCH 4123',
  timer: 30 * 60,
  rev: {
    AL: { name: 'Alcohols and Phenols Explainer', url: '../../alcohols/index.html' },
    CB: { name: 'Carbonyl Compounds Explainer', url: '../../carbonyls/index.html' },
    U9: { name: 'Unit 9 lecture notes (Carboxylic acids and derivatives)' },
  },
  pages: {
    AL: { 4: '1°, 2° or 3°?', 5: 'The naming rules', 6: 'Build a name, step by step', 7: 'Two or more OH, and rings', 10: 'Hydrogen bonds', 11: 'Boiling point trends', 12: 'Solubility in water', 13: 'Alcohols as acids', 17: 'Alkene + steam', 19: 'Methanol and fermentation', 25: 'Oxidation: 1°, 2°, 3°', 27: 'Stop at the aldehyde', 28: 'Dehydration to alkenes', 30: 'Ethers at 140 °C' },
    CB: { 3: 'Aldehyde or ketone?', 5: 'The naming rules', 6: 'Name an aldehyde', 7: 'C=O outranks –OH', 10: 'The polar C=O', 11: 'Boiling points', 12: 'Solubility in water', 15: 'Oxidising alcohols', 17: 'Stop at the aldehyde', 25: 'Reduction' },
  },

  /* ---------------- SECTION 1: GUIDED ---------------- */
  s1: [
  { id: 'S1-E1', kind: 'MEQ', no: 1, clo: 'CLO1', marks: 4, rev: ['AL', 6], fig: 'fig1.png', figAlt: 'Two skeletal structures. (a) A five-carbon chain with an OH group and a methyl group on carbon 2 and a methyl group on carbon 4. (b) A cyclohexane ring with an OH group on one carbon and a methyl group on the next carbon.',
    stem: ['Give the IUPAC name of alcohols (a) and (b), and classify each as a primary, secondary or tertiary alcohol. <b>(4 marks)</b>'],
    steps: [
      { q: 'Find the carbon that carries the –OH. How many carbon atoms are bonded directly to it?', type: 'nums', rev: ['AL', 4], fields: [{ l: '(a)', a: 3 }, { l: '(b)', a: 2 }],
        h1: 'Count only carbons joined to the C–OH carbon itself, not the O or H atoms.',
        h2: 'In a skeletal structure every corner and line end is a carbon. In (a), the C–OH carbon has two methyl branches and the chain. In (b), it has two ring neighbours.' },
      { q: 'Classify each alcohol.', type: 'sel', rev: ['AL', 4], fields: [
          { l: '(a)', o: ['Primary (1°)', 'Secondary (2°)', 'Tertiary (3°)'], a: 'Tertiary (3°)' },
          { l: '(b)', o: ['Primary (1°)', 'Secondary (2°)', 'Tertiary (3°)'], a: 'Secondary (2°)' }],
        h1: 'Use your counts from step 1: 1 carbon → primary, 2 → secondary, 3 → tertiary.',
        h2: 'The class is the number of carbons bonded to the carbon that carries the –OH group.' },
      { q: 'Name (a). Number the longest chain from the end nearer the –OH.', type: 'sel', rev: ['AL', 6], fields: [
          { l: 'Longest chain', o: ['Butane', 'Pentane', 'Hexane'], a: 'Pentane' },
          { l: 'Name of (a)', o: ['2,4-dimethylpentan-2-ol', '2,4-dimethylpentan-4-ol', '4-methylhexan-2-ol', '2-methyl-4-methylpentan-2-ol'], a: '2,4-dimethylpentan-2-ol' }],
        h1: 'Count the carbons in the longest chain that includes the C–OH carbon. Then give –OH the lowest number.',
        h2: 'The chain has five carbons. Numbering from the –OH end puts –OH on C2, and methyl groups on C2 and C4. Two methyls are written "dimethyl".' },
      { q: 'Name (b). In a ring, the C–OH carbon is C1.', type: 'sel', rev: ['AL', 7], fields: [
          { l: 'Name of (b)', o: ['2-methylcyclohexan-1-ol', '1-methylcyclohexan-2-ol', '6-methylcyclohexan-1-ol', '2-methylhexan-1-ol'], a: '2-methylcyclohexan-1-ol' }],
        h1: 'Start numbering at the carbon with –OH, then go round the ring the way that reaches the methyl group first.',
        h2: 'The methyl sits on the ring carbon next to C1, so it is on C2. The ring has six carbons, so the parent is cyclohexane.' },
    ],
    marking: ['(a) 2,4-dimethylpentan-2-ol (1)', '(a) Tertiary alcohol (1)', '(b) 2-methylcyclohexan-1-ol (1)', '(b) Secondary alcohol (1)'] },

  { id: 'S1-C1', kind: 'MCQ', no: 1, clo: 'CLO1', marks: 1, rev: ['AL', 6], fig: 'fig2.png', figAlt: 'Skeletal structure: a six-carbon chain with a methyl group on carbon 2, an OH group on carbon 3 and an ethyl group on carbon 4.',
    stem: ['Choose the CORRECT IUPAC name for the following compound:'],
    opts: ['4-ethyl-2-methylhexan-3-ol', '3-ethyl-5-methylhexan-4-ol', '2-methyl-4-ethylhexan-3-ol', '4-ethyl-2-methylheptan-3-ol'],
    steps: [
      { q: 'How many carbons are in the longest chain that includes the C–OH carbon?', type: 'nums', fields: [{ l: 'Carbons in the longest chain', a: 6 }],
        h1: 'Trace every path through the C–OH carbon and count the corners and line ends.',
        h2: 'The ethyl branch and the rest of the chain are both two carbons long, so either way the chain has the same length.' },
      { q: 'Number the chain from the end nearer the –OH. Which carbon carries each group?', type: 'nums', fields: [{ l: '–OH on carbon', a: 3 }, { l: 'Methyl on carbon', a: 2 }, { l: 'Ethyl on carbon', a: 4 }],
        h1: 'The –OH must get the lowest possible number.',
        h2: 'Start at the end of the chain beside the branching methyl. The –OH is then on C3.' },
      { q: 'In what order are the substituent names written?', type: 'pick', opts: ['In alphabetical order', 'In order of their position numbers', 'Smallest group first'], ans: 0,
        why: { 1: 'Position numbers go with each group, but they do not set the order of the names.', 2: 'Size does not decide the order.' },
        h1: 'Ethyl and methyl: which comes first in the alphabet?',
        h2: 'Substituents are listed alphabetically, so ethyl comes before methyl.' },
      { q: 'Pick the answer.', type: 'pick', letters: true, optsFrom: 'item', ans: 0,
        why: { 1: 'This numbers the chain from the wrong end. The –OH must get the lowest number.', 2: 'The groups are right, but substituents must be in alphabetical order.', 3: 'Recount the longest chain. It has six carbons, not seven.' },
        h1: 'Put your chain length, numbers and order together.',
        h2: 'Six-carbon chain (hexan-), –OH on C3, ethyl on C4 and methyl on C2, ethyl written first.' },
    ] },

  { id: 'S1-E2', kind: 'MEQ', no: 2, clo: 'CLO1', marks: 3, rev: ['AL', 11],
    stem: ['Butan-1-ol (CH₃CH₂CH₂CH₂OH, Mr 74) boils at 118 °C, but ethoxyethane (CH₃CH₂OCH₂CH₃, Mr 74) boils at 35 °C.', 'Explain this difference in boiling points. <b>(3 marks)</b>'],
    steps: [
      { q: 'Choose the strongest type of intermolecular force between the molecules of each compound.', type: 'sel', rev: ['AL', 10], fields: [
          { l: 'Butan-1-ol', o: ['Hydrogen bonding', 'Dipole–dipole forces', 'Dispersion forces only'], a: 'Hydrogen bonding' },
          { l: 'Ethoxyethane', o: ['Hydrogen bonding', 'Dipole–dipole forces', 'Dispersion forces only'], a: 'Dipole–dipole forces' }],
        h1: 'Hydrogen bonding needs an H atom bonded directly to O, N or F.',
        h2: 'Butan-1-ol has an O–H group. Ethoxyethane has a polar C–O–C, but no H on the oxygen.' },
      { q: 'Why can ethoxyethane molecules NOT hydrogen bond with each other?', type: 'pick', opts: ['There is no H atom bonded directly to the O atom', 'The molecule has no oxygen atom', 'The molecules are non-polar', 'The molecules are heavier than butan-1-ol'], ans: 0,
        why: { 1: 'Look again: ethoxyethane has an O between the two ethyl groups.', 2: 'The C–O bonds are polar, so the molecule is polar.', 3: 'Both have Mr 74, so mass is not the difference.' },
        h1: 'Look at what the oxygen in ethoxyethane is bonded to.',
        h2: 'In C–O–C, the oxygen is bonded to two carbons and no hydrogen.' },
      { q: 'Build your answer: tap the sentences you need. One sentence does not belong.', type: 'order',
        sents: ['Butan-1-ol molecules form hydrogen bonds with each other through their O–H groups.',
                'Ethoxyethane has no H bonded to O, so its molecules are held only by weaker dipole–dipole and dispersion forces.',
                'More energy is needed to overcome the hydrogen bonds, so butan-1-ol boils at a higher temperature.',
                'Boiling butan-1-ol breaks its C–O bonds, which takes a lot of energy.'],
        groups: [[0, 1], [2]], bad: { 3: 'One sentence says boiling breaks bonds inside the molecule. Boiling only separates whole molecules.' },
        h1: 'Name the force in each compound first, then link it to energy and boiling point.',
        h2: 'One sentence for butan-1-ol, one for ethoxyethane, then the energy sentence last. Leave out the one that does not fit.' },
    ],
    marking: ['Butan-1-ol molecules form hydrogen bonds through the O–H group (1)', 'Ethoxyethane has no H bonded to O, so only weaker dipole–dipole and dispersion forces act between its molecules (1)', 'More energy is needed to overcome the hydrogen bonds, so butan-1-ol has the higher boiling point (1)'] },

  { id: 'S1-E3', kind: 'MEQ', no: 3, clo: 'CLO2', marks: 3, rev: ['AL', 17],
    stem: ['2-Methylpropene, (CH₃)₂C=CH₂, reacts with steam to form an alcohol.', '(a) Give the IUPAC name of the MAJOR product. <b>(1 mark)</b>', '(b) State the catalyst and conditions used. <b>(1 mark)</b>', '(c) Explain why this product is formed rather than its isomer. <b>(1 mark)</b>'],
    steps: [
      { q: 'What adds across the C=C in this reaction?', type: 'pick', opts: ['H and OH (from H₂O)', 'Two OH groups', 'H₂', 'O and H₂'], ans: 0,
        why: { 1: 'Only one –OH is added. Water also supplies an H.', 2: 'Adding H₂ makes an alkane, not an alcohol.', 3: 'Steam adds as H and OH, not as O and H₂.' },
        h1: 'Steam is H₂O. It adds across the double bond as two pieces.',
        h2: 'This is hydration: one carbon of the C=C gets H, the other gets –OH.' },
      { q: 'Which carbon of the C=C gets the H atom?', type: 'pick', opts: ['The CH₂ carbon, which already has more H atoms', 'The (CH₃)₂C carbon, which has no H atoms', 'Both carbons get an H atom'], ans: 0,
        why: { 1: 'That is the opposite of Markovnikov’s rule.', 2: 'Only one H is added; the other carbon gets the –OH.' },
        h1: 'Markovnikov’s rule: "the rich get richer" in H atoms.',
        h2: 'H adds to the carbon that already has more H atoms, so –OH goes to the carbon with fewer H atoms.' },
      { q: 'Name the major product and give the conditions.', type: 'sel', fields: [
          { l: '(a) Major product', o: ['2-methylpropan-2-ol', '2-methylpropan-1-ol', 'butan-2-ol', '2-methylpropane'], a: '2-methylpropan-2-ol' },
          { l: '(b) Catalyst', o: ['Phosphoric(V) acid (H₃PO₄)', 'Nickel', 'Yeast', 'Sodium borohydride (NaBH₄)'], a: 'Phosphoric(V) acid (H₃PO₄)' },
          { l: '(b) Conditions', o: ['High temperature and pressure (about 300 °C, 60–70 atm)', 'Room temperature in sunlight', 'About 35 °C with no air', 'Reflux with acidified K₂Cr₂O₇'], a: 'High temperature and pressure (about 300 °C, 60–70 atm)' }],
        h1: 'The –OH goes on the central carbon, which keeps both methyl groups.',
        h2: 'The product is a three-carbon chain with a methyl and an –OH on C2. Industrial hydration uses an acid catalyst at high temperature and pressure.' },
    ],
    marking: ['(a) 2-methylpropan-2-ol (1)', '(b) Phosphoric(V) acid (H₃PO₄) catalyst, high temperature and pressure (about 300 °C, 60–70 atm) (1)', '(c) Markovnikov’s rule: H adds to the C=C carbon that already has more H atoms (the CH₂), so –OH goes to the central carbon (1)'] },

  { id: 'S1-C2', kind: 'MCQ', no: 2, clo: 'CLO2', marks: 1, rev: ['AL', 19],
    stem: ['Glucose is fermented to make ethanol. Which set of conditions is used?'],
    opts: ['Yeast, about 35 °C, no air', 'Yeast, 100 °C, plenty of air', 'H₃PO₄ catalyst, 300 °C, 60 atm', 'Nickel catalyst, 150 °C, hydrogen gas'],
    steps: [
      { q: 'What does the work in fermentation?', type: 'pick', opts: ['Enzymes in yeast', 'An acid catalyst', 'A metal catalyst'], ans: 0,
        why: { 1: 'An acid catalyst is used for hydration of ethene, not fermentation.', 2: 'A metal catalyst is used for hydrogenation, not fermentation.' },
        h1: 'Fermentation is a biological process.',
        h2: 'Yeast contains the enzymes that turn glucose into ethanol and carbon dioxide.' },
      { q: 'Choose the temperature and the air supply.', type: 'sel', fields: [
          { l: 'Temperature', o: ['About 35 °C', 'About 100 °C', 'About 300 °C'], a: 'About 35 °C' },
          { l: 'Air', o: ['No air (anaerobic)', 'Plenty of air'], a: 'No air (anaerobic)' }],
        h1: 'Enzymes are proteins. What happens to them if it is too hot?',
        h2: 'Warm, not hot, so the enzymes work but are not denatured. With air, the ethanol would be oxidised to ethanoic acid.' },
      { q: 'Pick the answer.', type: 'pick', letters: true, optsFrom: 'item', ans: 0,
        why: { 1: 'At 100 °C the yeast enzymes are denatured, and air turns ethanol into ethanoic acid.', 2: 'These are the conditions for making ethanol from ethene and steam.', 3: 'This is hydrogenation, not fermentation.' },
        h1: 'Use your answers to steps 1 and 2.',
        h2: 'Yeast, warm, and no air.' },
    ] },

  { id: 'S1-E4', kind: 'MEQ', no: 4, clo: 'CLO3', marks: 3, rev: ['AL', 25],
    stem: ['Predict the organic product (give its IUPAC name) when each alcohol is heated under reflux with excess acidified potassium dichromate(VI), K₂Cr₂O₇/H₂SO₄. If there is no reaction, write "no reaction" and explain why. <b>(3 marks)</b>', '(a) 2-methylpropan-1-ol, (CH₃)₂CHCH₂OH', '(b) cyclohexanol', '(c) 3-methylpentan-3-ol, CH₃CH₂C(CH₃)(OH)CH₂CH₃'],
    steps: [
      { q: 'Classify each alcohol first.', type: 'sel', rev: ['AL', 4], fields: [
          { l: '(a)', o: ['Primary (1°)', 'Secondary (2°)', 'Tertiary (3°)'], a: 'Primary (1°)' },
          { l: '(b)', o: ['Primary (1°)', 'Secondary (2°)', 'Tertiary (3°)'], a: 'Secondary (2°)' },
          { l: '(c)', o: ['Primary (1°)', 'Secondary (2°)', 'Tertiary (3°)'], a: 'Tertiary (3°)' }],
        h1: 'Count the carbons bonded to the C–OH carbon.',
        h2: '(a) The –OH is on a CH₂ at the chain end. (b) The C–OH carbon has two ring neighbours. (c) The C–OH carbon has three carbon groups.' },
      { q: 'What does each class give with EXCESS oxidising agent under reflux?', type: 'sel', fields: [
          { l: 'Primary', o: ['Carboxylic acid', 'Aldehyde', 'Ketone', 'No reaction'], a: 'Carboxylic acid' },
          { l: 'Secondary', o: ['Carboxylic acid', 'Aldehyde', 'Ketone', 'No reaction'], a: 'Ketone' },
          { l: 'Tertiary', o: ['Carboxylic acid', 'Aldehyde', 'Ketone', 'No reaction'], a: 'No reaction' }],
        h1: 'Reflux keeps any aldehyde in the flask, so it keeps being oxidised.',
        h2: 'Primary → aldehyde → carboxylic acid under reflux. Secondary → ketone, and it stops there. Tertiary is not oxidised.' },
      { q: 'Name the products.', type: 'sel', fields: [
          { l: '(a)', o: ['2-methylpropanoic acid', '2-methylpropanal', 'butanoic acid', 'No reaction'], a: '2-methylpropanoic acid' },
          { l: '(b)', o: ['Cyclohexanone', 'Cyclohexanal', 'Cyclohexanoic acid', 'No reaction'], a: 'Cyclohexanone' },
          { l: '(c)', o: ['3-methylpentan-3-one', '3-methylpentanoic acid', 'No reaction'], a: 'No reaction' }],
        h1: 'The carbon skeleton does not change. Only the C–OH becomes C=O (or COOH).',
        h2: '(a) keeps its branched four-carbon skeleton. (b) is a ring ketone. (c) cannot form C=O without breaking a C–C bond.' },
      { q: 'Why is there no reaction for (c)?', type: 'pick', opts: ['The C–OH carbon has no H atom to lose', 'Tertiary alcohols have no –OH group', 'The molecule is too large to react', 'Tertiary alcohols are not soluble in the acid'], ans: 0,
        why: { 1: 'It does have an –OH group: the name ends in -ol.', 2: 'Size is not the reason.', 3: 'Solubility is not the reason.' },
        h1: 'Oxidation removes an H from the O and an H from the C–OH carbon.',
        h2: 'In a tertiary alcohol the C–OH carbon is bonded to three carbons and the O, so it has no H to remove.' },
    ],
    marking: ['(a) 2-methylpropanoic acid (1)', '(b) Cyclohexanone (1)', '(c) No reaction: tertiary alcohol, so the C–OH carbon has no H atom to lose (1)'] },

  { id: 'S1-C3', kind: 'MCQ', no: 3, clo: 'CLO3', marks: 1, rev: ['AL', 28],
    stem: ['Cyclohexanol is heated with excess concentrated H₂SO₄ at 170 °C. Which product is formed?'],
    opts: ['Cyclohexene', 'Cyclohexanone', 'Dicyclohexyl ether', 'Cyclohexane'],
    steps: [
      { q: 'What does hot concentrated H₂SO₄ remove from an alcohol?', type: 'pick', opts: ['A water molecule (dehydration)', 'Two H atoms (oxidation)', 'The whole –OH group, adding H in its place'], ans: 0,
        why: { 1: 'Oxidation uses an oxidising agent such as acidified K₂Cr₂O₇ or PCC.', 2: 'That would be reduction to an alkane, which does not happen here.' },
        h1: 'Concentrated H₂SO₄ is a dehydrating agent.',
        h2: 'It removes H₂O: the –OH from one carbon and an H from the carbon next to it.' },
      { q: 'Which product does each set of conditions give?', type: 'sel', fields: [
          { l: '170 °C, excess acid', o: ['Alkene', 'Ether'], a: 'Alkene' },
          { l: '140 °C, excess alcohol', o: ['Alkene', 'Ether'], a: 'Ether' }],
        rev: ['AL', 30],
        h1: 'Higher temperature removes water from one molecule; lower temperature joins two molecules.',
        h2: 'At 170 °C each alcohol molecule loses water to form a C=C. At 140 °C, with alcohol in excess, two molecules join and lose one water.' },
      { q: 'Pick the answer.', type: 'pick', letters: true, optsFrom: 'item', ans: 0,
        why: { 1: 'A ketone forms by oxidation, not with concentrated H₂SO₄.', 2: 'An ether forms at 140 °C with excess alcohol.', 3: 'Removing water makes a C=C, so the product is unsaturated.' },
        h1: 'Use your answer for 170 °C with excess acid.',
        h2: 'Removing water from the ring leaves a C=C in the ring.' },
    ] },

  { id: 'S1-E5', kind: 'MEQ', no: 5, clo: 'CLO4', marks: 3, rev: ['CB', 5], fig: 'fig3.png', figAlt: 'Three skeletal structures. (a) An aldehyde: CHO at the end of a chain whose carbon 3 has two methyl groups. (b) A ketone: C=O in a five-carbon chain at carbon 3, with a methyl group on carbon 2. (c) A four-carbon chain with CHO at one end and an OH on carbon 3.',
    stem: ['Give the IUPAC name of each of the following carbonyl compounds. <b>(3 marks)</b>'],
    steps: [
      { q: 'Classify each compound.', type: 'sel', rev: ['CB', 3], fields: [
          { l: '(a)', o: ['Aldehyde', 'Ketone'], a: 'Aldehyde' },
          { l: '(b)', o: ['Aldehyde', 'Ketone'], a: 'Ketone' },
          { l: '(c)', o: ['Aldehyde', 'Ketone'], a: 'Aldehyde' }],
        h1: 'Where is the C=O: at the end of the chain or inside it?',
        h2: 'C=O at the chain end (with an H) is an aldehyde, ending -al. C=O between two carbons is a ketone, ending -one.' },
      { q: 'Name (a). The CHO carbon is always C1.', type: 'sel', rev: ['CB', 6], fields: [
          { l: '(a)', o: ['3,3-dimethylbutanal', '2,2-dimethylbutanal', '3,3-dimethylbutan-1-al', '2,2-dimethylbutan-4-al'], a: '3,3-dimethylbutanal' }],
        h1: 'Count the chain including the CHO carbon. Number from the CHO end.',
        h2: 'The chain has four carbons with the CHO as C1. Both methyl groups sit on C3. An aldehyde needs no number for the C=O.' },
      { q: 'Name (b). Give the C=O the lowest number.', type: 'sel', rev: ['CB', 5], fields: [
          { l: '(b)', o: ['2-methylpentan-3-one', '4-methylpentan-3-one', '2-methylpentan-2-one', '2-methylhexan-3-one'], a: '2-methylpentan-3-one' }],
        h1: 'The C=O is in the middle of a five-carbon chain, so it is C3 from either end. Then give the methyl the lowest number.',
        h2: 'With C=O on C3 either way, number from the end that puts the methyl on C2.' },
      { q: 'Name (c). It has both C=O and –OH: which sets the ending?', type: 'sel', rev: ['CB', 7], fields: [
          { l: '(c)', o: ['3-hydroxybutanal', '2-hydroxybutanal', '4-oxobutan-2-ol', '3-hydroxybutan-1-one'], a: '3-hydroxybutanal' }],
        h1: 'C=O outranks –OH, so the name ends in -al and –OH becomes the prefix "hydroxy".',
        h2: 'Number from the CHO carbon (C1). The –OH is then on C3.' },
    ],
    marking: ['(a) 3,3-dimethylbutanal (1)', '(b) 2-methylpentan-3-one (1)', '(c) 3-hydroxybutanal (1)'] },

  { id: 'S1-C4', kind: 'MCQ', no: 4, clo: 'CLO4', marks: 1, rev: ['CB', 12],
    stem: ['Which carbonyl compound is the LEAST soluble in water?'],
    opts: ['Ethanal (CH₃CHO)', 'Propanone (CH₃COCH₃)', 'Butanal (CH₃CH₂CH₂CHO)', 'Heptan-2-one (CH₃CO(CH₂)₄CH₃)'],
    steps: [
      { q: 'How does a carbonyl compound dissolve in water?', type: 'pick', opts: ['Lone pairs on the C=O oxygen accept hydrogen bonds from water', 'Its molecules form hydrogen bonds with each other', 'It reacts with water to form ions', 'Its hydrocarbon chain bonds to water'], ans: 0,
        why: { 1: 'Aldehydes and ketones have no H on O, so they cannot hydrogen bond with each other.', 2: 'They dissolve as molecules, not ions.', 3: 'The hydrocarbon chain is non-polar and does not attract water.' },
        h1: 'Water has the O–H; the carbonyl compound has the polar C=O.',
        h2: 'Water’s H atoms form hydrogen bonds to the lone pairs on the carbonyl oxygen.' },
      { q: 'As the hydrocarbon chain gets longer, solubility in water…', type: 'pick', opts: ['decreases', 'increases', 'stays the same'], ans: 0,
        why: { 1: 'A longer chain is more non-polar, so it fits into water less well.', 2: 'The chain length matters.' },
        h1: 'The chain is the non-polar part.',
        h2: 'Each extra CH₂ adds non-polar surface that cannot hydrogen bond with water.' },
      { q: 'Pick the answer.', type: 'pick', letters: true, optsFrom: 'item', ans: 3,
        why: { 0: 'Ethanal has only two carbons, so its C=O dominates and it mixes freely with water.', 1: 'Propanone is short and mixes freely with water.', 2: 'Butanal is fairly soluble. One compound has a much longer chain.' },
        h1: 'Find the compound with the longest non-polar chain.',
        h2: 'Count the carbons in each one. The most carbons means the least soluble.' },
    ] },

  { id: 'S1-C5', kind: 'MCQ', no: 5, clo: 'CLO5', marks: 1, rev: ['CB', 17],
    stem: ['A student oxidises butan-1-ol with acidified K₂Cr₂O₇ and wants to collect butanal, not butanoic acid. What must the student do?'],
    opts: ['Distil the butanal off as soon as it forms', 'Heat the mixture under reflux for an hour', 'Use excess oxidising agent', 'Cool the mixture in ice before adding the reagent'],
    steps: [
      { q: 'What happens to an aldehyde if it stays in the flask with the oxidising agent?', type: 'pick', opts: ['It is oxidised further to a carboxylic acid', 'It is reduced back to the alcohol', 'Nothing: aldehydes cannot be oxidised'], ans: 0,
        why: { 1: 'An oxidising agent does not reduce.', 2: 'Aldehydes are easily oxidised. That is the Tollens’ and Fehling’s test idea.' },
        h1: 'Primary alcohol → aldehyde → ?',
        h2: 'Aldehydes oxidise easily, so with the oxidising agent still present the aldehyde turns into the carboxylic acid.' },
      { q: 'Butanal boils at 75 °C and butan-1-ol at 118 °C. How can the aldehyde escape the oxidising agent?', type: 'pick', opts: ['Its lower boiling point lets it be distilled off as it forms', 'It sinks to the bottom of the flask', 'It reacts with the H₂SO₄'], ans: 0,
        why: { 1: 'Separation here uses boiling points, not density.', 2: 'Reacting with the acid would not protect it.' },
        h1: 'The aldehyde has no O–H, so it boils lower than the alcohol.',
        h2: 'Heat the mixture gently and the aldehyde boils off first, leaving the flask before it can be oxidised further.' },
      { q: 'Pick the answer.', type: 'pick', letters: true, optsFrom: 'item', ans: 0,
        why: { 1: 'Reflux keeps the aldehyde in the flask, so it oxidises to butanoic acid.', 2: 'Excess oxidising agent pushes the reaction on to the acid.', 3: 'Cooling slows the reaction but does not stop the aldehyde being oxidised.' },
        h1: 'Use your answer to step 2.',
        h2: 'Remove the aldehyde from the flask as it forms.' },
    ] },

  { id: 'S1-E6', kind: 'MEQ', no: 6, clo: 'CLO6', marks: 3, rev: ['CB', 25],
    stem: ['Predict the organic product (give its IUPAC name) when each compound is reduced with NaBH₄ followed by dilute acid.', '(a) 2,2-dimethylpropanal, (CH₃)₃CCHO <b>(1 mark)</b>', '(b) 3-methylbutan-2-one, CH₃COCH(CH₃)₂ <b>(1 mark)</b>', '(c) Classify the product in (b) as a primary, secondary or tertiary alcohol. <b>(1 mark)</b>'],
    steps: [
      { q: 'What does NaBH₄ do to a C=O group?', type: 'pick', opts: ['Adds H across it to give C–OH', 'Removes the oxygen to give CH₂', 'Oxidises it to COOH', 'Adds a carbon to the chain'], ans: 0,
        why: { 1: 'NaBH₄ does not remove the oxygen; the O becomes –OH.', 2: 'NaBH₄ is a reducing agent, not an oxidising agent.', 3: 'NaBH₄ adds hydride (H⁻), not carbon.' },
        h1: 'NaBH₄ is a source of hydride ions (H⁻). Reduction adds hydrogen.',
        h2: 'H⁻ attacks the C=O carbon; the dilute acid then puts H on the oxygen. C=O becomes CH–OH.' },
      { q: 'What does each type of carbonyl compound give?', type: 'sel', fields: [
          { l: 'Aldehyde', o: ['Primary alcohol', 'Secondary alcohol', 'Tertiary alcohol'], a: 'Primary alcohol' },
          { l: 'Ketone', o: ['Primary alcohol', 'Secondary alcohol', 'Tertiary alcohol'], a: 'Secondary alcohol' }],
        h1: 'Count the carbons bonded to the C=O carbon. Reduction does not change them.',
        h2: 'An aldehyde C=O carbon has one carbon neighbour, so it gives a primary alcohol. A ketone has two, so it gives a secondary alcohol.' },
      { q: 'Name the products and classify (b).', type: 'sel', fields: [
          { l: '(a)', o: ['2,2-dimethylpropan-1-ol', '2,2-dimethylpropan-2-ol', '2,2-dimethylpropanoic acid', 'pentan-1-ol'], a: '2,2-dimethylpropan-1-ol' },
          { l: '(b)', o: ['3-methylbutan-2-ol', '2-methylbutan-3-ol', '3-methylbutan-1-ol', '2-methylbutan-2-ol'], a: '3-methylbutan-2-ol' },
          { l: '(c)', o: ['Primary', 'Secondary', 'Tertiary'], a: 'Secondary' }],
        h1: 'Keep the same skeleton. Swap -al for -an-1-ol, and -one for -ol at the same position.',
        h2: '(a) keeps three carbons in the chain and two methyls on C2. (b) keeps the four-carbon chain, with –OH on C2 and methyl on C3.' },
    ],
    marking: ['(a) 2,2-dimethylpropan-1-ol (1)', '(b) 3-methylbutan-2-ol (1)', '(c) Secondary alcohol (1)'] },

  { id: 'S1-C6', kind: 'MCQ', no: 6, clo: 'CLO6', marks: 1, rev: ['CB', 25],
    stem: ['Which compound gives propan-2-ol when it is reduced with NaBH₄ followed by dilute acid?'],
    opts: ['Propanone', 'Propanal', 'Propanoic acid', 'Propene'],
    steps: [
      { q: 'Is propan-2-ol primary, secondary or tertiary?', type: 'pick', opts: ['Primary', 'Secondary', 'Tertiary'], ans: 1,
        why: { 0: 'The –OH is on C2, which has two carbon neighbours.', 2: 'The C–OH carbon has two carbons and one H, not three carbons.' },
        h1: 'Draw CH₃CH(OH)CH₃ and count the carbons on the C–OH carbon.',
        h2: 'The middle carbon is bonded to two CH₃ groups, so it is secondary.' },
      { q: 'Which type of carbonyl compound is reduced to a secondary alcohol?', type: 'pick', opts: ['Ketone', 'Aldehyde', 'Carboxylic acid'], ans: 0,
        why: { 1: 'Aldehydes give primary alcohols.', 2: 'NaBH₄ does not reduce carboxylic acids.' },
        h1: 'The C=O carbon keeps its two carbon neighbours when it is reduced.',
        h2: 'A ketone’s C=O carbon has two carbon neighbours, so it becomes a secondary C–OH.' },
      { q: 'Pick the answer.', type: 'pick', letters: true, optsFrom: 'item', ans: 0,
        why: { 1: 'Propanal is an aldehyde: it gives propan-1-ol.', 2: 'NaBH₄ does not reduce carboxylic acids.', 3: 'Propene has no C=O. It needs steam and an acid catalyst to make an alcohol.' },
        h1: 'Which option is a three-carbon ketone?',
        h2: 'Propanone is CH₃COCH₃: its C=O is on C2, so reduction puts the –OH on C2.' },
    ] },

  { id: 'S1-E7', kind: 'MEQ', no: 7, clo: 'CLO7', marks: 3, rev: ['U9', 'Naming carboxylic acids and their derivatives'], fig: 'fig4.png', figAlt: 'Three skeletal structures. (a) A five-carbon chain ending in COOH with a methyl group on carbon 3. (b) An ester: a four-carbon acyl chain with a methyl group on carbon 3, joined through O to a methyl group. (c) An acyl chloride: C(=O)Cl attached to a carbon bearing two methyl groups.',
    stem: ['Give the IUPAC name of each of the following compounds. <b>(3 marks)</b>'],
    steps: [
      { q: 'Identify the functional group in each compound.', type: 'sel', fields: [
          { l: '(a)', o: ['Carboxylic acid', 'Ester', 'Acyl chloride', 'Amide'], a: 'Carboxylic acid' },
          { l: '(b)', o: ['Carboxylic acid', 'Ester', 'Acyl chloride', 'Amide'], a: 'Ester' },
          { l: '(c)', o: ['Carboxylic acid', 'Ester', 'Acyl chloride', 'Amide'], a: 'Acyl chloride' }],
        h1: 'Look at what is attached to the C=O carbon: –OH, –O–C, –Cl or –N.',
        h2: 'C(=O)OH is an acid, C(=O)O–C is an ester, C(=O)Cl is an acyl chloride.' },
      { q: 'Name (a). The COOH carbon is C1.', type: 'sel', fields: [
          { l: '(a)', o: ['3-methylpentanoic acid', '3-methylhexanoic acid', '2-ethylbutanoic acid', '3-methylpentan-1-oic acid'], a: '3-methylpentanoic acid' }],
        h1: 'Count the longest chain including the COOH carbon, and number from it.',
        h2: 'The chain has five carbons (pentanoic acid) and the methyl is on C3.' },
      { q: 'Name (b). An ester is named "alkyl alkanoate": the part on the O first, then the acid part.', type: 'sel', fields: [
          { l: 'Alkyl part (on the O)', o: ['Methyl', 'Ethyl', '3-methylbutyl'], a: 'Methyl' },
          { l: 'Acid part (with the C=O)', o: ['3-methylbutanoate', 'butanoate', '2-methylbutanoate', 'methanoate'], a: '3-methylbutanoate' }],
        h1: 'Split the ester at the single-bonded O. The side without C=O is the alkyl part.',
        h2: 'The O carries one CH₃ (methyl). The C=O side has four carbons with a methyl on C3, numbering from the C=O carbon.' },
      { q: 'Name (c). Acyl chlorides end in "-oyl chloride".', type: 'sel', fields: [
          { l: '(c)', o: ['2-methylpropanoyl chloride', '2-methylpropyl chloride', '1-chloro-2-methylpropan-1-one', 'butanoyl chloride'], a: '2-methylpropanoyl chloride' }],
        h1: 'Count the carbons including the C=O carbon (C1).',
        h2: 'Three carbons in the chain (propanoyl) with a methyl on C2.' },
    ],
    marking: ['(a) 3-methylpentanoic acid (1)', '(b) Methyl 3-methylbutanoate (1)', '(c) 2-methylpropanoyl chloride (1)'] },

  { id: 'S1-C7', kind: 'MCQ', no: 7, clo: 'CLO7', marks: 1, rev: ['U9', 'Functional groups of acid derivatives'],
    stem: ['Identify the functional group in CH₃CH₂CH₂COCl.'],
    opts: ['Acyl chloride', 'Chloroalkane', 'Ketone', 'Ester'],
    steps: [
      { q: 'What is the Cl atom bonded to?', type: 'pick', opts: ['A C=O carbon', 'A CH₂ carbon with no C=O', 'An oxygen atom'], ans: 0,
        why: { 1: 'Read COCl as one group: C, =O and Cl on the same carbon.', 2: 'In COCl the Cl is on the carbon, not on the O.' },
        h1: 'COCl means one carbon carrying =O and –Cl.',
        h2: 'The last carbon has a double bond to O and a single bond to Cl.' },
      { q: 'Pick the answer.', type: 'pick', letters: true, optsFrom: 'item', ans: 0,
        why: { 1: 'In a chloroalkane, Cl is on a carbon with no C=O.', 2: 'A ketone has C=O between two carbons, with no Cl.', 3: 'An ester has C(=O)O–C, with no Cl.' },
        h1: 'C=O with –Cl on the same carbon.',
        h2: 'R–COCl is an acyl (acid) chloride: here, butanoyl chloride.' },
    ] },

  { id: 'S1-E8', kind: 'MEQ', no: 8, clo: 'CLO8', marks: 3, rev: ['U9', 'Physical properties of carboxylic acids'],
    stem: ['Propanoic acid (CH₃CH₂COOH, Mr 74) boils at 141 °C, but methyl ethanoate (CH₃COOCH₃, Mr 74) boils at 57 °C.', 'Explain this difference in boiling points. <b>(3 marks)</b>'],
    steps: [
      { q: 'Choose the strongest intermolecular force in each compound.', type: 'sel', fields: [
          { l: 'Propanoic acid', o: ['Hydrogen bonding', 'Dipole–dipole forces', 'Dispersion forces only'], a: 'Hydrogen bonding' },
          { l: 'Methyl ethanoate', o: ['Hydrogen bonding', 'Dipole–dipole forces', 'Dispersion forces only'], a: 'Dipole–dipole forces' }],
        h1: 'Which molecule has an H bonded directly to O?',
        h2: 'COOH contains O–H. The ester COOCH₃ has polar C=O and C–O bonds but no O–H.' },
      { q: 'How do carboxylic acid molecules pair up in the liquid?', type: 'pick', opts: ['Two molecules join by two hydrogen bonds to form a dimer', 'Each molecule forms one ionic bond with another', 'They form covalent bonds between molecules'], ans: 0,
        why: { 1: 'The acid molecules are neutral; these are hydrogen bonds, not ionic bonds.', 2: 'Intermolecular forces are not covalent bonds.' },
        h1: 'The O–H of one molecule points at the C=O of the other, and the other way round.',
        h2: 'Each pair of acid molecules is held by two hydrogen bonds: a hydrogen-bonded dimer.' },
      { q: 'Build your answer: tap the sentences you need. One sentence does not belong.', type: 'order',
        sents: ['Propanoic acid molecules form hydrogen bonds through their O–H groups, pairing up as hydrogen-bonded dimers.',
                'Methyl ethanoate has no H bonded to O, so its molecules are held only by weaker dipole–dipole and dispersion forces.',
                'More energy is needed to separate the propanoic acid molecules, so it boils at a higher temperature.',
                'Methyl ethanoate molecules form hydrogen bonds with each other through their C=O group.'],
        groups: [[0, 1], [2]], bad: { 3: 'One sentence says esters hydrogen bond with each other. An ester has no O–H, so it cannot.' },
        h1: 'Name the force in each compound, then link it to energy.',
        h2: 'One sentence for each compound, then the energy sentence last. Leave out the sentence that is wrong.' },
    ],
    marking: ['Propanoic acid molecules form hydrogen bonds (O–H), pairing up as hydrogen-bonded dimers (1)', 'Methyl ethanoate has no H bonded to O, so only weaker dipole–dipole and dispersion forces act between its molecules (1)', 'More energy is needed to separate the acid molecules, so propanoic acid has the higher boiling point (1)'] },

  { id: 'S1-C8', kind: 'MCQ', no: 8, clo: 'CLO8', marks: 1, rev: ['U9', 'Acid strength of carboxylic acids'],
    stem: ['Which of the following is the STRONGEST acid?'],
    opts: ['Ethanoic acid (CH₃COOH)', 'Fluoroethanoic acid (CH₂FCOOH)', 'Chloroethanoic acid (CH₂ClCOOH)', 'Bromoethanoic acid (CH₂BrCOOH)'],
    steps: [
      { q: 'What makes a carboxylic acid stronger?', type: 'pick', opts: ['An electron-withdrawing group that spreads out the negative charge on the ion formed', 'A longer hydrocarbon chain', 'An electron-donating alkyl group next to COOH'], ans: 0,
        why: { 1: 'A longer chain does not make the acid stronger.', 2: 'Electron-donating groups make the negative charge less stable, so the acid is weaker.' },
        h1: 'The acid gives away H⁺ and leaves RCOO⁻. What makes RCOO⁻ more stable?',
        h2: 'A halogen pulls electron density towards itself, spreading the negative charge of RCOO⁻, so H⁺ is lost more easily.' },
      { q: 'Which halogen pulls electrons most strongly?', type: 'pick', opts: ['F', 'Cl', 'Br'], ans: 0,
        why: { 1: 'Cl is less electronegative than one of the others.', 2: 'Br is the least electronegative of the three.' },
        h1: 'Electronegativity falls going down Group 17.',
        h2: 'Fluorine is the most electronegative element.' },
      { q: 'Pick the answer.', type: 'pick', letters: true, optsFrom: 'item', ans: 1,
        why: { 0: 'Ethanoic acid has no electron-withdrawing halogen, so it is the weakest here.', 2: 'Cl withdraws electrons, but not as strongly as one of the other halogens.', 3: 'Br is the weakest electron-withdrawer of the three halogens.' },
        h1: 'The strongest electron-withdrawing halogen gives the strongest acid.',
        h2: 'Use your answer to step 2.' },
    ] },

  { id: 'S1-E9', kind: 'MEQ', no: 9, clo: 'CLO9', marks: 3, rev: ['U9', 'Making esters (esterification)'],
    stem: ['Propanoic acid is warmed with propan-1-ol in the presence of a catalyst.', '(a) Give the IUPAC name of the ester formed. <b>(1 mark)</b>', '(b) Name the catalyst. <b>(1 mark)</b>', '(c) This reaction is described as a condensation reaction. Explain why. <b>(1 mark)</b>'],
    steps: [
      { q: 'Which part of the ester name comes from each reactant?', type: 'sel', fields: [
          { l: 'From propan-1-ol', o: ['Propyl', 'Propanoate'], a: 'Propyl' },
          { l: 'From propanoic acid', o: ['Propyl', 'Propanoate'], a: 'Propanoate' }],
        h1: 'Ester name = (alcohol part)-yl (acid part)-oate.',
        h2: 'The alcohol becomes the "alkyl" word written first; the acid becomes the "-oate" word written second.' },
      { q: 'Name the ester and the catalyst.', type: 'sel', fields: [
          { l: '(a) Ester', o: ['Propyl propanoate', 'Propanoyl propanoate', 'Propyl propanol', 'Dipropyl ether'], a: 'Propyl propanoate' },
          { l: '(b) Catalyst', o: ['Concentrated sulfuric acid (H₂SO₄)', 'Sodium hydroxide', 'Acidified K₂Cr₂O₇', 'NaBH₄'], a: 'Concentrated sulfuric acid (H₂SO₄)' }],
        h1: 'Both parts come from three-carbon compounds.',
        h2: 'Alcohol part first (propyl), then the acid part (propanoate). The usual catalyst is a few drops of concentrated acid.' },
      { q: 'Why is esterification called a condensation reaction?', type: 'pick', opts: ['Two molecules join and a small molecule, water, is removed', 'The ester condenses into a liquid on cooling', 'A gas is given off', 'The acid loses its C=O group'], ans: 0,
        why: { 1: 'Condensation here describes the reaction type, not a change of state.', 2: 'No gas forms; the small molecule lost is water.', 3: 'The ester keeps the C=O group.' },
        h1: 'Count the molecules in and out: acid + alcohol → ester + ?',
        h2: 'Acid + alcohol → ester + water. Joining two molecules with loss of a small molecule is condensation.' },
    ],
    marking: ['(a) Propyl propanoate (1)', '(b) Concentrated sulfuric acid (H₂SO₄) (1)', '(c) Two molecules join together and a small molecule (water) is removed (1)'] },

  { id: 'S1-C9', kind: 'MCQ', no: 9, clo: 'CLO9', marks: 1, rev: ['U9', 'Making acyl chlorides'],
    stem: ['Which reagent converts butanoic acid into butanoyl chloride?'],
    opts: ['Thionyl chloride (SOCl₂)', 'Dilute hydrochloric acid', 'Chlorine gas in UV light', 'Sodium chloride solution'],
    steps: [
      { q: 'Which group in butanoic acid must be replaced by Cl?', type: 'pick', opts: ['The –OH of the COOH group', 'An H on the chain', 'The C=O oxygen'], ans: 0,
        why: { 1: 'Replacing a chain H gives a chloro acid, not an acyl chloride.', 2: 'An acyl chloride keeps its C=O.' },
        h1: 'Compare RCOOH with RCOCl.',
        h2: 'The –OH on the C=O carbon is swapped for –Cl.' },
      { q: 'Pick the answer.', type: 'pick', letters: true, optsFrom: 'item', ans: 0,
        why: { 1: 'Dilute HCl does not replace the –OH of a carboxylic acid.', 2: 'Cl₂ in UV light substitutes H atoms on the chain (free-radical substitution).', 3: 'Sodium chloride does not react with carboxylic acids.' },
        h1: 'One reagent replaces the –OH of COOH with Cl.',
        h2: 'SOCl₂: RCOOH + SOCl₂ → RCOCl + SO₂ + HCl.' },
    ] },
  ],

  /* ---------------- SECTION 2: HINTS ON REQUEST ---------------- */
  s2: [
  { id: 'S2-C1', kind: 'MCQ', no: 1, clo: 'CLO1', marks: 1, rev: ['AL', 4],
    stem: ['Which of the following is a SECONDARY alcohol?'],
    opts: ['Cyclopentanol', '2-methylpropan-2-ol', '2-methylpropan-1-ol', 'Phenylmethanol (C₆H₅CH₂OH)'], ans: 0,
    why: { 1: 'The C–OH carbon in 2-methylpropan-2-ol has three carbon neighbours: tertiary.', 2: 'The –OH is on a CH₂ at the end of the chain: primary.', 3: 'The –OH is on a CH₂ joined to one ring carbon: primary.' },
    hints: ['Count the carbons bonded to the carbon carrying the –OH.', 'In a ring alcohol, the C–OH carbon has two ring carbons as neighbours.'] },
  { id: 'S2-E1', kind: 'MEQ', no: 1, clo: 'CLO1', marks: 3, rev: ['AL', 6],
    stem: ['(a) Give the IUPAC name of (CH₃)₃CCH₂OH and classify it. <b>(2 marks)</b>', '(b) Give the IUPAC name of HOCH₂CH₂CH₂OH. <b>(1 mark)</b>'],
    parts: [
      { p: '(a) Name', type: 'sel', o: ['2,2-dimethylpropan-1-ol', '2,2-dimethylpropan-3-ol', '1,1-dimethylpropan-1-ol', 'pentan-1-ol'], a: '2,2-dimethylpropan-1-ol', hints: ['The longest chain through the C–OH carbon has three carbons.', 'Number from the –OH end: –OH on C1, and both methyls on C2.'] },
      { p: '(a) Class', type: 'sel', o: ['Primary', 'Secondary', 'Tertiary'], a: 'Primary', rev: ['AL', 4], hints: ['The –OH is on the CH₂ group.', 'That CH₂ carbon is bonded to only one other carbon.'] },
      { p: '(b) Name', type: 'sel', o: ['propane-1,3-diol', 'propan-1,3-diol', 'propane-1,3-ol', 'propane-diol'], a: 'propane-1,3-diol', rev: ['AL', 7], hints: ['With two –OH groups, keep the "e" of the alkane and add "-diol".', 'Give both –OH positions: one on each end carbon of a three-carbon chain.'] },
    ],
    marking: ['(a) 2,2-dimethylpropan-1-ol (1)', '(a) Primary alcohol (1)', '(b) Propane-1,3-diol (1)'] },
  { id: 'S2-C2', kind: 'MCQ', no: 2, clo: 'CLO1', marks: 1, rev: ['AL', 11],
    stem: ['Arrange the following compounds of formula C₅H₁₂O in order of INCREASING boiling point: pentan-1-ol, 2,2-dimethylpropan-1-ol, ethoxypropane.'],
    opts: ['ethoxypropane < 2,2-dimethylpropan-1-ol < pentan-1-ol', 'pentan-1-ol < 2,2-dimethylpropan-1-ol < ethoxypropane', 'ethoxypropane < pentan-1-ol < 2,2-dimethylpropan-1-ol', '2,2-dimethylpropan-1-ol < ethoxypropane < pentan-1-ol'], ans: 0,
    why: { 1: 'This is the reverse: the ether has no O–H, so it boils lowest.', 2: 'The ether is lowest, but compare the two alcohols: branching reduces surface contact.', 3: 'The branched compound is still an alcohol and can hydrogen bond, unlike the ether.' },
    hints: ['Which compound cannot hydrogen bond with itself?', 'Of the two alcohols, the straight chain has more surface contact, so stronger dispersion forces.'] },
  { id: 'S2-E2', kind: 'MEQ', no: 2, clo: 'CLO1', marks: 3, rev: ['AL', 12],
    stem: ['Methanol mixes with water in all proportions, but octan-1-ol is almost insoluble in water.', '(a) State the type of interaction between methanol and water molecules. <b>(1 mark)</b>', '(b) Explain why octan-1-ol is almost insoluble. <b>(1 mark)</b>', '(c) Which is more soluble in water: butan-1-ol or butane-1,4-diol? <b>(1 mark)</b>'],
    parts: [
      { p: '(a)', type: 'sel', o: ['Hydrogen bonding', 'Dispersion forces only', 'Ionic bonding', 'Covalent bonding'], a: 'Hydrogen bonding', hints: ['Both methanol and water have O–H groups.', 'O–H groups attract each other through H…O interactions.'] },
      { p: '(b)', type: 'pick', o: ['Its long non-polar hydrocarbon chain cannot hydrogen bond with water and outweighs the single –OH group.', 'It has no –OH group.', 'Its molecules are ionic.', 'It reacts with water.'], a: 0, hints: ['Octan-1-ol still has an –OH. What else is in the molecule?', 'Eight carbons of non-polar chain push water away.'] },
      { p: '(c)', type: 'sel', o: ['Butan-1-ol', 'Butane-1,4-diol'], a: 'Butane-1,4-diol', hints: ['Both have four carbons. Which has more –OH groups?', 'More –OH groups means more hydrogen bonds with water.'] },
    ],
    marking: ['(a) Hydrogen bonding between the O–H groups of methanol and water (1)', '(b) The long non-polar hydrocarbon chain cannot hydrogen bond with water and outweighs the –OH group (1)', '(c) Butane-1,4-diol (two –OH groups, more hydrogen bonds with water) (1)'] },
  { id: 'S2-C3', kind: 'MCQ', no: 3, clo: 'CLO2', marks: 1, rev: ['AL', 17],
    stem: ['Which alkene gives 2-methylbutan-2-ol as the MAJOR product when it reacts with steam and an acid catalyst?'],
    opts: ['2-methylbut-2-ene', 'Pent-1-ene', 'Pent-2-ene', '2-methylpropene'], ans: 0,
    why: { 1: 'Pent-1-ene has no branch, so it cannot give a methyl-branched alcohol.', 2: 'Pent-2-ene has no branch either.', 3: '2-Methylpropene has only four carbons; the product has five.' },
    hints: ['The product has five carbons with a methyl branch, so the alkene must too.', 'Hydration only adds H and OH; it does not change the carbon skeleton.'] },
  { id: 'S2-E3', kind: 'MEQ', no: 3, clo: 'CLO2', marks: 3, rev: ['AL', 17],
    stem: ['But-2-ene, CH₃CH=CHCH₃, reacts with steam.', '(a) Name the product. <b>(1 mark)</b>', '(b) Name the catalyst. <b>(1 mark)</b>', '(c) Explain why only ONE alcohol is formed. <b>(1 mark)</b>'],
    parts: [
      { p: '(a)', type: 'sel', o: ['Butan-2-ol', 'Butan-1-ol', '2-methylpropan-2-ol', 'Butane-2,3-diol'], a: 'Butan-2-ol', hints: ['The –OH goes onto one of the two C=C carbons.', 'Both C=C carbons are C2 or C3, so the –OH ends up on C2.'] },
      { p: '(b)', type: 'sel', o: ['Phosphoric(V) acid (H₃PO₄)', 'Nickel', 'Yeast', 'NaBH₄'], a: 'Phosphoric(V) acid (H₃PO₄)', hints: ['Industrial hydration uses an acid catalyst.', 'The acid is held on a solid support at about 300 °C and 60–70 atm.'] },
      { p: '(c)', type: 'pick', o: ['The C=C is symmetrical, so adding –OH to either carbon gives the same product.', 'Markovnikov’s rule puts –OH on the end carbon.', 'Steam can only add to one side of a molecule.', 'But-2-ene has no H atoms on its C=C carbons.'], a: 0, hints: ['Compare the two carbons of the C=C. What is attached to each?', 'Each C=C carbon carries one H and one CH₃, so the molecule looks the same from both sides.'] },
    ],
    marking: ['(a) Butan-2-ol (1)', '(b) Phosphoric(V) acid (H₃PO₄) (1)', '(c) But-2-ene is symmetrical, so adding –OH to either C=C carbon gives the same alcohol (1)'] },
  { id: 'S2-C4', kind: 'MCQ', no: 4, clo: 'CLO3', marks: 1, rev: ['AL', 25],
    stem: ['Which alcohol does NOT turn warm acidified K₂Cr₂O₇ from orange to green?'],
    opts: ['2-methylpentan-2-ol', 'Pentan-2-ol', 'Pentan-1-ol', 'Cyclopentanol'], ans: 0,
    why: { 1: 'Pentan-2-ol is secondary: it is oxidised to a ketone, so the colour changes.', 2: 'Pentan-1-ol is primary: it is oxidised, so the colour changes.', 3: 'Cyclopentanol is secondary: it is oxidised to cyclopentanone.' },
    hints: ['Orange to green means the dichromate has oxidised the alcohol.', 'Which class of alcohol cannot be oxidised?'] },
  { id: 'S2-E4', kind: 'MEQ', no: 4, clo: 'CLO3', marks: 3, rev: ['AL', 28],
    stem: ['Propan-1-ol is heated with concentrated sulfuric acid.', '(a) Name the organic product at 170 °C with excess acid. <b>(1 mark)</b>', '(b) Name the organic product at 140 °C with excess alcohol. <b>(1 mark)</b>', '(c) Name the type of reaction in (a). <b>(1 mark)</b>'],
    parts: [
      { p: '(a)', type: 'sel', o: ['Propene', 'Propoxypropane', 'Propanal', 'Propanoic acid'], a: 'Propene', hints: ['At 170 °C each molecule loses one water molecule.', 'Losing –OH and a neighbouring H forms a C=C.'] },
      { p: '(b)', type: 'sel', o: ['Propene', 'Propoxypropane', 'Propanal', 'Propyl propanoate'], a: 'Propoxypropane', rev: ['AL', 30], hints: ['At 140 °C with excess alcohol, two alcohol molecules join.', 'Two propyl groups joined through an oxygen: an ether.'] },
      { p: '(c)', type: 'sel', o: ['Dehydration (elimination)', 'Oxidation', 'Hydration', 'Esterification'], a: 'Dehydration (elimination)', hints: ['What small molecule is removed?', 'Removing water is called…'] },
    ],
    marking: ['(a) Propene (1)', '(b) Propoxypropane (dipropyl ether) (1)', '(c) Dehydration (elimination of water) (1)'] },
  { id: 'S2-C5', kind: 'MCQ', no: 5, clo: 'CLO4', marks: 1, rev: ['CB', 6],
    stem: ['Choose the CORRECT IUPAC name for CH₃CH₂CH(CH₃)CH₂CHO.'],
    opts: ['3-methylpentanal', '2-methylpentanal', '3-methylhexanal', '3-methylpentan-2-one'], ans: 0,
    why: { 1: 'Number from the CHO carbon: the methyl is on C3, not C2.', 2: 'Count the chain again, including the CHO carbon: five carbons.', 3: 'The C=O is at the end with an H (CHO), so it is an aldehyde.' },
    hints: ['CHO at the end means an aldehyde, and its carbon is C1.', 'Count C1 (CHO), C2 (CH₂), C3 (CH with the methyl)…'] },
  { id: 'S2-E5', kind: 'MEQ', no: 5, clo: 'CLO4', marks: 3, rev: ['CB', 11],
    stem: ['Pentane (Mr 72) boils at 36 °C, butanal (Mr 72) at 75 °C and butan-1-ol (Mr 74) at 118 °C.', '(a) State the strongest intermolecular force between butanal molecules. <b>(1 mark)</b>', '(b) State the only intermolecular force between pentane molecules. <b>(1 mark)</b>', '(c) Explain why butan-1-ol boils higher than butanal. <b>(1 mark)</b>'],
    parts: [
      { p: '(a)', type: 'sel', o: ['Hydrogen bonding', 'Dipole–dipole forces', 'Dispersion forces'], a: 'Dipole–dipole forces', rev: ['CB', 10], hints: ['Butanal has a polar C=O but no O–H.', 'Permanent dipoles attract each other.'] },
      { p: '(b)', type: 'sel', o: ['Hydrogen bonding', 'Dipole–dipole forces', 'Dispersion forces'], a: 'Dispersion forces', hints: ['Pentane contains only C and H.', 'Non-polar molecules have only temporary dipoles.'] },
      { p: '(c)', type: 'pick', o: ['Butan-1-ol forms hydrogen bonds between its molecules, which are stronger than the dipole–dipole forces in butanal.', 'Butan-1-ol is heavier, so it has much stronger dispersion forces.', 'Butanal has no polar bonds.', 'Butan-1-ol has a C=O group.'], a: 0, hints: ['Their molar masses are almost the same, so mass is not the reason.', 'Which one has an O–H group?'] },
    ],
    marking: ['(a) Dipole–dipole forces (1)', '(b) Dispersion (London) forces (1)', '(c) Butan-1-ol molecules form hydrogen bonds, which are stronger than the dipole–dipole forces between butanal molecules, so more energy is needed to boil it (1)'] },
  { id: 'S2-C6', kind: 'MCQ', no: 6, clo: 'CLO5', marks: 1, rev: ['CB', 15],
    stem: ['Which alcohol gives a KETONE when it is oxidised with PCC?'],
    opts: ['Cyclopentanol', '2-methylpropan-1-ol', '2-methylpropan-2-ol', 'Methanol'], ans: 0,
    why: { 1: '2-Methylpropan-1-ol is primary, so PCC gives an aldehyde.', 2: 'A tertiary alcohol is not oxidised.', 3: 'Methanol gives methanal, an aldehyde.' },
    hints: ['Ketones come from one class of alcohol.', 'Secondary alcohols give ketones; which option is secondary?'] },
  { id: 'S2-E6', kind: 'MEQ', no: 6, clo: 'CLO6', marks: 3, rev: ['CB', 25],
    stem: ['Predict the organic product when each compound is reduced with NaBH₄ followed by dilute acid.', '(a) Pentanal <b>(1 mark)</b>', '(b) Cyclopentanone <b>(1 mark)</b>', '(c) Classify the product in (b). <b>(1 mark)</b>'],
    parts: [
      { p: '(a)', type: 'sel', o: ['Pentan-1-ol', 'Pentan-2-ol', 'Pentanoic acid', 'Pentane'], a: 'Pentan-1-ol', hints: ['An aldehyde C=O is at the end of the chain.', 'Reduction turns CHO into CH₂OH.'] },
      { p: '(b)', type: 'sel', o: ['Cyclopentanol', 'Cyclopentane', 'Cyclopentene', 'Pentan-1-ol'], a: 'Cyclopentanol', hints: ['The ring stays intact.', 'The ring C=O becomes a ring CH–OH.'] },
      { p: '(c)', type: 'sel', o: ['Primary', 'Secondary', 'Tertiary'], a: 'Secondary', rev: ['AL', 4], hints: ['Count the carbons bonded to the C–OH carbon in the ring.', 'A ketone always gives the same class of alcohol.'] },
    ],
    marking: ['(a) Pentan-1-ol (1)', '(b) Cyclopentanol (1)', '(c) Secondary alcohol (1)'] },
  { id: 'S2-C7', kind: 'MCQ', no: 7, clo: 'CLO6', marks: 1, rev: ['CB', 25],
    stem: ['Butanone is reduced with NaBH₄ followed by dilute acid. What is the product?'],
    opts: ['Butan-2-ol', 'Butan-1-ol', 'Butanoic acid', 'But-2-ene'], ans: 0,
    why: { 1: 'Butanone’s C=O is on C2, not C1.', 2: 'NaBH₄ reduces; it does not oxidise.', 3: 'Reduction gives an alcohol, not an alkene.' },
    hints: ['Butanone is CH₃COCH₂CH₃.', 'The C=O on C2 becomes CH–OH on C2.'] },
  { id: 'S2-C8', kind: 'MCQ', no: 8, clo: 'CLO7', marks: 1, rev: ['U9', 'Naming esters'],
    stem: ['Choose the CORRECT IUPAC name for CH₃CH₂COOCH₂CH₂CH₂CH₃.'],
    opts: ['Butyl propanoate', 'Propyl butanoate', 'Pentyl ethanoate', 'Butyl propanoic acid'], ans: 0,
    why: { 1: 'This swaps the two parts. The C=O side has three carbons.', 2: 'Count each side of the O separately: 3 carbons with C=O, 4 on the O.', 3: 'It is an ester, not an acid: there is no O–H.' },
    hints: ['Split at the single-bonded O: CH₃CH₂CO– | –O– | –CH₂CH₂CH₂CH₃.', 'The group on the O is named first (alkyl), then the C=O part (-oate).'] },
  { id: 'S2-E7', kind: 'MEQ', no: 7, clo: 'CLO7', marks: 3, rev: ['U9', 'Naming carboxylic acids and their derivatives'],
    stem: ['Give the IUPAC name of each compound. <b>(3 marks)</b>', '(a) CH₃CH₂CH₂CONH₂', '(b) CH₃CH₂COOCH₂CH₃', '(c) (CH₃)₂CHCOOH'],
    parts: [
      { p: '(a)', type: 'sel', o: ['Butanamide', 'Butylamine', 'Propanamide', 'Butanamine'], a: 'Butanamide', hints: ['CONH₂ is an amide group.', 'Count the carbons including the C=O carbon: four.'] },
      { p: '(b)', type: 'sel', o: ['Ethyl propanoate', 'Propyl ethanoate', 'Ethyl butanoate', 'Pentanoate'], a: 'Ethyl propanoate', hints: ['The part on the O is named first.', 'CH₂CH₃ on the O (ethyl); CH₃CH₂CO with the C=O (propanoate).'] },
      { p: '(c)', type: 'sel', o: ['2-methylpropanoic acid', 'Butanoic acid', '1-methylpropanoic acid', '2-methylbutanoic acid'], a: '2-methylpropanoic acid', hints: ['The COOH carbon is C1.', 'The longest chain through the COOH has three carbons, with a methyl on C2.'] },
    ],
    marking: ['(a) Butanamide (1)', '(b) Ethyl propanoate (1)', '(c) 2-methylpropanoic acid (1)'] },
  { id: 'S2-C9', kind: 'MCQ', no: 9, clo: 'CLO8', marks: 1, rev: ['AL', 13],
    stem: ['Which of the following is the WEAKEST acid?'],
    opts: ['Ethanol', 'Phenol', 'Ethanoic acid', 'Trichloroethanoic acid'], ans: 0,
    why: { 1: 'Phenol is stronger than ethanol because the ring spreads the negative charge of the phenoxide ion.', 2: 'Ethanoate ions are stabilised by the C=O, so ethanoic acid is fairly acidic.', 3: 'Three Cl atoms make this the strongest acid of the four.' },
    hints: ['Think about how well each ion left behind spreads its negative charge.', 'In the ethoxide ion, CH₃CH₂O⁻, the charge stays on one oxygen with nothing to spread it.'] },
  { id: 'S2-E8', kind: 'MEQ', no: 8, clo: 'CLO8', marks: 3, rev: ['U9', 'Acid strength and solubility of carboxylic acids'],
    stem: ['(a) Arrange CH₃COOH, CH₂FCOOH and CHF₂COOH in order of INCREASING acid strength. <b>(1 mark)</b>', '(b) Explain your order. <b>(1 mark)</b>', '(c) Which is more soluble in water: ethanoic acid or hexanoic acid? <b>(1 mark)</b>'],
    parts: [
      { p: '(a)', type: 'sel', o: ['CH₃COOH < CH₂FCOOH < CHF₂COOH', 'CHF₂COOH < CH₂FCOOH < CH₃COOH', 'CH₂FCOOH < CH₃COOH < CHF₂COOH'], a: 'CH₃COOH < CH₂FCOOH < CHF₂COOH', hints: ['F atoms withdraw electrons.', 'More F atoms, more electron withdrawal.'] },
      { p: '(b)', type: 'pick', o: ['Each F atom withdraws electron density, spreading the negative charge of the carboxylate ion, so H⁺ is lost more easily.', 'F atoms donate electrons to the COOH group.', 'Heavier acids are always stronger.', 'F atoms form hydrogen bonds with water.'], a: 0, hints: ['After losing H⁺, the acid is a negative ion.', 'A more spread-out negative charge makes the ion more stable.'] },
      { p: '(c)', type: 'sel', o: ['Ethanoic acid', 'Hexanoic acid'], a: 'Ethanoic acid', hints: ['Both have one COOH group.', 'The longer non-polar chain reduces solubility.'] },
    ],
    marking: ['(a) CH₃COOH < CH₂FCOOH < CHF₂COOH (1)', '(b) F is electron-withdrawing; more F atoms spread the negative charge of the carboxylate ion more, so it forms more easily (1)', '(c) Ethanoic acid (shorter non-polar chain) (1)'] },
  { id: 'S2-C10', kind: 'MCQ', no: 10, clo: 'CLO9', marks: 1, rev: ['U9', 'Reactions of acyl chlorides'],
    stem: ['Propanoyl chloride reacts vigorously with water. Which other product is formed besides propanoic acid?'],
    opts: ['Hydrogen chloride (HCl)', 'Chlorine (Cl₂)', 'Hydrogen (H₂)', 'Carbon dioxide (CO₂)'], ans: 0,
    why: { 1: 'The Cl leaves as a chloride with an H, not as Cl₂.', 2: 'No H₂ is formed: water supplies –OH and H.', 3: 'The carbon skeleton stays in propanoic acid; no CO₂ is released.' },
    hints: ['RCOCl + H₂O → RCOOH + ?', 'The –Cl is replaced by –OH; the leftover H and Cl join.'] },
  { id: 'S2-E9', kind: 'MEQ', no: 9, clo: 'CLO9', marks: 3, rev: ['U9', 'Hydrolysis of esters'],
    stem: ['Ethyl methanoate, HCOOCH₂CH₃, is heated under reflux with aqueous sodium hydroxide.', '(a) Name the salt formed. <b>(1 mark)</b>', '(b) Name the alcohol formed. <b>(1 mark)</b>', '(c) Name the type of reaction. <b>(1 mark)</b>'],
    parts: [
      { p: '(a)', type: 'sel', o: ['Sodium methanoate', 'Sodium ethanoate', 'Sodium ethoxide', 'Methanoic acid'], a: 'Sodium methanoate', hints: ['The salt comes from the acid part (the C=O side).', 'HCOO– is the methanoate part.'] },
      { p: '(b)', type: 'sel', o: ['Ethanol', 'Methanol', 'Propan-1-ol', 'Ethanal'], a: 'Ethanol', hints: ['The alcohol comes from the part on the O.', 'CH₂CH₃ on the O gives a two-carbon alcohol.'] },
      { p: '(c)', type: 'sel', o: ['Hydrolysis', 'Esterification', 'Oxidation', 'Dehydration'], a: 'Hydrolysis', hints: ['Water (as OH⁻) splits the ester.', 'Splitting a bond using water is…'] },
    ],
    marking: ['(a) Sodium methanoate (1)', '(b) Ethanol (1)', '(c) (Alkaline) hydrolysis (1)'] },
  ],

  /* ---------------- SECTION 3: EXAM MODE ---------------- */
  s3: [
  { id: 'S3-C1', kind: 'MCQ', no: 1, clo: 'CLO1', marks: 1, rev: ['AL', 4], stem: ['Which compound is a TERTIARY alcohol?'], opts: ['3-ethylpentan-3-ol', '3-methylbutan-1-ol', 'Pentan-3-ol', '2,2-dimethylpropan-1-ol'], ans: 0 },
  { id: 'S3-C2', kind: 'MCQ', no: 2, clo: 'CLO1', marks: 1, rev: ['AL', 12], stem: ['Which alcohol is the MOST soluble in water?'], opts: ['Hexan-1-ol', 'Methanol', 'Butan-1-ol', 'Octan-1-ol'], ans: 1 },
  { id: 'S3-C3', kind: 'MCQ', no: 3, clo: 'CLO2', marks: 1, rev: ['AL', 17], stem: ['How is ethanol made from ethene industrially?'], opts: ['Ethene + H₂, nickel catalyst', 'Ethene + steam, phosphoric(V) acid catalyst', 'Ethene + HBr, then water', 'Fermentation of ethene with yeast'], ans: 1 },
  { id: 'S3-C4', kind: 'MCQ', no: 4, clo: 'CLO3', marks: 1, rev: ['AL', 28], stem: ['Ethanol is heated with excess concentrated H₂SO₄ at 170 °C. Which product is formed?'], opts: ['Ethoxyethane', 'Ethanal', 'Ethene', 'Ethanoic acid'], ans: 2 },
  { id: 'S3-C5', kind: 'MCQ', no: 5, clo: 'CLO4', marks: 1, rev: ['CB', 3], stem: ['Which compound is a ketone?'], opts: ['CH₃CH₂CH₂CHO', 'CH₃CH₂COCH₃', 'CH₃COOCH₃', 'CH₃CH₂COOH'], ans: 1 },
  { id: 'S3-C6', kind: 'MCQ', no: 6, clo: 'CLO5', marks: 1, rev: ['CB', 15], stem: ['Which alcohol is oxidised by PCC to propanal?'], opts: ['Propan-2-ol', '2-methylpropan-2-ol', 'Propan-1-ol', 'Propane-1,2-diol'], ans: 2 },
  { id: 'S3-C7', kind: 'MCQ', no: 7, clo: 'CLO6', marks: 1, rev: ['CB', 25], stem: ['What is formed when 2-methylpropanal is reduced with NaBH₄ followed by dilute acid?'], opts: ['2-methylpropan-2-ol', '2-methylpropanoic acid', 'Butan-1-ol', '2-methylpropan-1-ol'], ans: 3 },
  { id: 'S3-C8', kind: 'MCQ', no: 8, clo: 'CLO7', marks: 1, rev: ['U9', 'Functional groups of acid derivatives'], stem: ['Identify the functional group in CH₃CH₂COOCH₃.'], opts: ['Carboxylic acid', 'Ketone', 'Ester', 'Ether'], ans: 2 },
  { id: 'S3-C9', kind: 'MCQ', no: 9, clo: 'CLO8', marks: 1, rev: ['U9', 'Physical properties of carboxylic acids'], stem: ['These compounds have similar molar masses. Which has the HIGHEST boiling point?'], opts: ['Pentan-1-ol (Mr 88)', 'Hexane (Mr 86)', 'Pentanal (Mr 86)', 'Butanoic acid (Mr 88)'], ans: 3 },
  { id: 'S3-C10', kind: 'MCQ', no: 10, clo: 'CLO9', marks: 1, rev: ['U9', 'Hydrolysis of esters'], stem: ['Methyl ethanoate is heated under reflux with aqueous sodium hydroxide. What are the products?'], opts: ['Ethanoic acid and methanol', 'Sodium methanoate and ethanol', 'Sodium ethanoate and methanol', 'Methanol and ethanal'], ans: 2 },

  { id: 'S3-E1', kind: 'MEQ', no: 1, clo: 'CLO1', marks: 3, rev: ['AL', 6],
    stem: ['(a) Give the IUPAC name of CH₃CH₂C(CH₃)(OH)CH₂CH₃ and classify it as a primary, secondary or tertiary alcohol. <b>(2 marks)</b>', '(b) Give the IUPAC name of HOCH₂CH(OH)CH₂CH₃. <b>(1 mark)</b>'],
    parts: [
      { p: '(a) Name', type: 'sel', o: ['3-methylpentan-3-ol', '3-ethylbutan-2-ol', '2-ethylbutan-2-ol', '3-methylpentan-2-ol'], a: '3-methylpentan-3-ol' },
      { p: '(a) Class', type: 'sel', o: ['Primary', 'Secondary', 'Tertiary'], a: 'Tertiary' },
      { p: '(b) Name', type: 'sel', o: ['Butane-1,2-diol', 'Butan-1,2-diol', 'Butane-3,4-diol', 'Butane-1,2-ol'], a: 'Butane-1,2-diol', rev: ['AL', 7] },
    ],
    marking: ['(a) 3-methylpentan-3-ol (1)', '(a) Tertiary alcohol (1)', '(b) Butane-1,2-diol (1)'] },
  { id: 'S3-E2', kind: 'MEQ', no: 2, clo: 'CLO1', marks: 2, rev: ['AL', 11],
    stem: ['Ethane-1,2-diol (HOCH₂CH₂OH, Mr 62) boils at 197 °C, but propan-1-ol (Mr 60) boils at 97 °C.', '(a) State the strongest type of intermolecular force in both compounds. <b>(1 mark)</b>', '(b) Explain why ethane-1,2-diol has the higher boiling point. <b>(1 mark)</b>'],
    parts: [
      { p: '(a)', type: 'sel', o: ['Hydrogen bonding', 'Dipole–dipole forces', 'Dispersion forces', 'Ionic bonding'], a: 'Hydrogen bonding' },
      { p: '(b)', type: 'typed', o: ['Ethane-1,2-diol is heavier, so it has stronger dispersion forces.', 'Each ethane-1,2-diol molecule has two –OH groups, so it forms more hydrogen bonds per molecule and more energy is needed to separate the molecules.', 'Ethane-1,2-diol has stronger covalent bonds.', 'Propan-1-ol cannot form hydrogen bonds.'], a: 1 },
    ],
    marking: ['(a) Hydrogen bonding (1)', '(b) Ethane-1,2-diol has two –OH groups per molecule, so it forms more hydrogen bonds, needing more energy to separate the molecules (1)'] },
  { id: 'S3-E3', kind: 'MEQ', no: 3, clo: 'CLO2', marks: 2, rev: ['AL', 17],
    stem: ['Pent-1-ene reacts with steam in the presence of a catalyst.', '(a) Give the IUPAC name of the MAJOR product. <b>(1 mark)</b>', '(b) Name the catalyst. <b>(1 mark)</b>'],
    parts: [
      { p: '(a)', type: 'sel', o: ['Pentan-1-ol', 'Pentan-2-ol', 'Pentan-3-ol', 'Pentane'], a: 'Pentan-2-ol' },
      { p: '(b)', type: 'sel', o: ['Phosphoric(V) acid (H₃PO₄)', 'Nickel', 'Yeast', 'NaBH₄'], a: 'Phosphoric(V) acid (H₃PO₄)' },
    ],
    marking: ['(a) Pentan-2-ol (Markovnikov: –OH on the C=C carbon with fewer H atoms) (1)', '(b) Phosphoric(V) acid (H₃PO₄) (1)'] },
  { id: 'S3-E4', kind: 'MEQ', no: 4, clo: 'CLO3', marks: 3, rev: ['AL', 25],
    stem: ['Each alcohol is heated under reflux with excess acidified potassium dichromate(VI).', '(a) Name the organic product from propan-1-ol. <b>(1 mark)</b>', '(b) Name the organic product from pentan-2-ol. <b>(1 mark)</b>', '(c) State the colour change of the dichromate. <b>(1 mark)</b>'],
    parts: [
      { p: '(a)', type: 'sel', o: ['Propanoic acid', 'Propanal', 'Propanone', 'No reaction'], a: 'Propanoic acid' },
      { p: '(b)', type: 'sel', o: ['Pentan-2-one', 'Pentanoic acid', 'Pentanal', 'No reaction'], a: 'Pentan-2-one' },
      { p: '(c)', type: 'sel', o: ['Orange to green', 'Green to orange', 'Purple to colourless', 'Colourless to orange'], a: 'Orange to green' },
    ],
    marking: ['(a) Propanoic acid (1)', '(b) Pentan-2-one (1)', '(c) Orange to green (1)'] },
  { id: 'S3-E5', kind: 'MEQ', no: 5, clo: 'CLO4', marks: 2, rev: ['CB', 5],
    stem: ['Give the IUPAC name of each compound. <b>(2 marks)</b>', '(a) (CH₃)₂CHCH₂CH₂CHO', '(b) CH₃CH₂COCH(CH₃)CH₂CH₃'],
    parts: [
      { p: '(a)', type: 'sel', o: ['4-methylpentanal', '2-methylpentanal', '4-methylpentan-1-one', '2-methylpentan-5-al'], a: '4-methylpentanal', rev: ['CB', 6] },
      { p: '(b)', type: 'sel', o: ['4-methylhexan-3-one', '3-methylhexan-4-one', '4-methylhexan-2-one', '3-ethylpentan-2-one'], a: '4-methylhexan-3-one' },
    ],
    marking: ['(a) 4-methylpentanal (1)', '(b) 4-methylhexan-3-one (1)'] },
  { id: 'S3-E6', kind: 'MEQ', no: 6, clo: 'CLO6', marks: 2, rev: ['CB', 25],
    stem: ['Hexan-3-one is reduced with NaBH₄ followed by dilute acid.', '(a) Name the product. <b>(1 mark)</b>', '(b) Classify the product as a primary, secondary or tertiary alcohol. <b>(1 mark)</b>'],
    parts: [
      { p: '(a)', type: 'sel', o: ['Hexan-3-ol', 'Hexan-1-ol', 'Hexanoic acid', 'Hex-3-ene'], a: 'Hexan-3-ol' },
      { p: '(b)', type: 'sel', o: ['Primary', 'Secondary', 'Tertiary'], a: 'Secondary', rev: ['AL', 4] },
    ],
    marking: ['(a) Hexan-3-ol (1)', '(b) Secondary alcohol (1)'] },
  { id: 'S3-E7', kind: 'MEQ', no: 7, clo: 'CLO7', marks: 2, rev: ['U9', 'Naming carboxylic acids and their derivatives'],
    stem: ['Give the IUPAC name of each compound. <b>(2 marks)</b>', '(a) CH₃CH₂CH₂COCl', '(b) CH₃COOCH₂CH₂CH₃'],
    parts: [
      { p: '(a)', type: 'sel', o: ['Butanoyl chloride', '1-chlorobutan-1-one', 'Propanoyl chloride', 'Butyl chloride'], a: 'Butanoyl chloride' },
      { p: '(b)', type: 'sel', o: ['Propyl ethanoate', 'Ethyl propanoate', 'Propyl propanoate', 'Pentanoate'], a: 'Propyl ethanoate' },
    ],
    marking: ['(a) Butanoyl chloride (1)', '(b) Propyl ethanoate (1)'] },
  { id: 'S3-E8', kind: 'MEQ', no: 8, clo: 'CLO8', marks: 2, rev: ['U9', 'Acid strength of carboxylic acids'],
    stem: ['(a) State the strongest type of intermolecular force between ethanoic acid molecules. <b>(1 mark)</b>', '(b) Explain why trifluoroethanoic acid (CF₃COOH) is a much stronger acid than ethanoic acid (CH₃COOH). <b>(1 mark)</b>'],
    parts: [
      { p: '(a)', type: 'sel', o: ['Hydrogen bonding', 'Dipole–dipole forces', 'Dispersion forces', 'Ionic bonding'], a: 'Hydrogen bonding' },
      { p: '(b)', type: 'typed', o: ['CF₃COOH is heavier, so it loses H⁺ more easily.', 'The F atoms donate electrons to the COOH group.', 'The three F atoms withdraw electron density, spreading the negative charge of the CF₃COO⁻ ion, so H⁺ is lost more easily.', 'CF₃COOH forms more hydrogen bonds with water.'], a: 2 },
    ],
    marking: ['(a) Hydrogen bonding (hydrogen-bonded dimers) (1)', '(b) The highly electronegative F atoms withdraw electron density and stabilise the carboxylate ion, so CF₃COOH loses H⁺ more readily (1)'] },
  { id: 'S3-E9', kind: 'MEQ', no: 9, clo: 'CLO9', marks: 2, rev: ['U9', 'Making esters (esterification)'],
    stem: ['Methanoic acid is warmed with ethanol in the presence of a catalyst.', '(a) Name the ester formed. <b>(1 mark)</b>', '(b) Name the catalyst. <b>(1 mark)</b>'],
    parts: [
      { p: '(a)', type: 'sel', o: ['Ethyl methanoate', 'Methyl ethanoate', 'Ethyl ethanoate', 'Methyl methanoate'], a: 'Ethyl methanoate' },
      { p: '(b)', type: 'sel', o: ['Concentrated sulfuric acid (H₂SO₄)', 'Sodium hydroxide', 'Acidified K₂Cr₂O₇', 'NaBH₄'], a: 'Concentrated sulfuric acid (H₂SO₄)' },
    ],
    marking: ['(a) Ethyl methanoate (1)', '(b) Concentrated sulfuric acid (1)'] },
  ],
};

/* Options above are written with the right answer first. This fixed shuffle (seeded by item id, the same for
   every student) reorders MCQ options, step picks and part picks, and longer dropdown lists, and remaps the keys.
   Ordered lists (1°/2°/3°, aldehyde/ketone, two-option lists) keep their order. */
(function () {
  const D = window.EP;
  const seed = str => { let h = 2166136261; for (const c of str) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  const perm = (n, key) => { let x = seed(key) || 1; const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; x >>>= 0; const j = x % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const inv = p => { const r = []; p.forEach((old, k) => { r[old] = k; }); return r; };
  const remapWhy = (why, iv) => { if (!why) return why; const o = {}; for (const k in why) o[iv[+k]] = why[k]; return o; };
  const ordered = o => o.length < 3 || o.some(x => /^(Primary|Secondary|Tertiary)/.test(x)) || o.every(x => /^About /.test(x));
  for (const sec of ['s1', 's2', 's3']) for (const it of D[sec]) {
    let itemInv = null;
    if (it.opts) { const p = perm(it.opts.length, it.id); itemInv = inv(p); it.opts = p.map(i => it.opts[i]); if (it.ans != null) it.ans = itemInv[it.ans]; it.why = remapWhy(it.why, itemInv); }
    (it.steps || []).forEach((st, n) => {
      if (st.type === 'pick') {
        if (st.optsFrom === 'item') { st.ans = itemInv[st.ans]; st.why = remapWhy(st.why, itemInv); }
        else if (!ordered(st.opts)) { const p = perm(st.opts.length, it.id + ':' + n), iv = inv(p); st.opts = p.map(i => st.opts[i]); st.ans = iv[st.ans]; st.why = remapWhy(st.why, iv); }
      }
      if (st.type === 'sel') st.fields.forEach((f, k) => { if (!ordered(f.o)) { const p = perm(f.o.length, it.id + ':' + n + ':' + k); f.o = p.map(i => f.o[i]); } });
    });
    (it.parts || []).forEach((pt, k) => {
      if (ordered(pt.o)) return;
      const p = perm(pt.o.length, it.id + '#' + k), iv = inv(p); pt.o = p.map(i => pt.o[i]);
      if (pt.type === 'pick' || pt.type === 'typed') pt.a = iv[pt.a];
    });
  }
})();

