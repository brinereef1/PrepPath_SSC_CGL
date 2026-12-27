// Original practice material for Reasoning and English. Each row contains the
// prompt, the key, three alternative answers and a short explanation.
(() => {
  const unit = (subject, chapter) => (title, concept, steps, tip, tiles, practice) => {
    const questions = practice.trim().split(/\r?\n/).map(line => line.trim().split('|'));
    add(subject, chapter, title, concept, steps.split('|'), tip, questions, tiles.split('|'));
  };
  let lesson = unit('logic', 'Patterns and relationships');
  lesson('Word analogies',
    'An analogy asks you to repeat a relationship. Make the first pair into a short sentence, such as “a painter uses a brush”. Then change only the two nouns. The direction of the relationship must stay the same.',
    'Use the pair “key and lock”.|A key opens a lock. A password opens something, too.|An account fits because a password gives access to it.',
    'Try the most specific link first. Two words can be related in several ways.',
    'Tool|Key|Object|Lock|Tool|Password|Object|Account', `
    A poet writes a poem. What does a composer write in the same relationship?|A symphony|A violin|An orchestra|A concert hall|The relationship is creator to work. The instrument, performers and venue have different roles.
    A shoal is a group of fish. A swarm is a group of which creatures?|Bees|Cattle|Wolves|Lions|A swarm of bees matches the collective noun relationship.
    If a thermometer measures temperature, what does a barometer measure?|Air pressure|Wind speed|Rainfall|Humidity|A barometer measures atmospheric pressure. An anemometer measures wind speed.
    Petal is to flower as page is to what?|Book|Library|Reader|Alphabet|A petal is one part of a flower, just as a page is part of a book.`);

  lesson('Number and symbol analogies',
    'Look for a short operation that works for more than one given pair. Test addition, multiplication, squares and digit changes. With symbols, check whether the change affects the order, the shape or both.',
    'Suppose 3 becomes 10 and 5 becomes 26.|Squaring gives 9 and 25, each one short.|Add 1 to the square. For 7 the output is 49 + 1 = 50.',
    'A rule that works for only one of the two examples is incomplete.',
    'Input|7|Square|49|Add 1|50', `
    Using one linear rule, 4 gives 14 and 7 gives 23. What does 10 give?|32|30|34|29|A rise of 3 in the input gives 9 more in the output. The rule is 3n + 2.
    If 12 becomes 21 and 47 becomes 74 by swapping digits, what does 93 become?|39|92|49|38|Move the tens digit to the units place and the units digit to the tens place.
    In a code, ●▲□ becomes □●▲ and ◆○■ becomes ■◆○. What does ▲★◇ become?|◇▲★|◇★▲|★◇▲|▲◇★|Move the final shape to the front while keeping the other two in order.
    If 3 gives 12 and 5 gives 30 by multiplying two consecutive integers starting with the input, what does 9 give?|90|81|72|99|Multiply 9 by the next integer, 10.`);

  lesson('Classification and the odd one out',
    'Find a property shared by three options. The fourth is the odd one out. The property could be meaning, a mathematical feature or a pattern of symbols.',
    'Compare 16, 25, 36 and 48.|The first three are 4², 5² and 6².|48 lies between 6² and 7². It is the only non-square.',
    'A good reason accounts for all three remaining choices.',
    '4²|16|5²|25|6²|36|Exception|48', `
    Which word is the odd one out by type of measuring unit?|Litre|Metre|Kilometre|Centimetre|A litre measures volume. The others measure length.
    Which number is the only composite number?|91|83|89|97|91 = 7 × 13. None of the other numbers has a divisor between 2 and its square root.
    Which group has a different arrangement of repeated symbols?|◆◇◇|▲○▲|□★□|●■●|Three groups have matching ends. The diamond group ends with two matching symbols.
    Choose the odd pair based on the relationship between the words.|Leaf and tree|Pup and dog|Calf and cow|Foal and horse|A leaf is part of a tree. In the other pairs, the first word names a young animal.`);

  lesson('Number series',
    'A series is an ordered list. Find how far the numbers jump. If jumps change steadily, compare the jumps themselves. If large and small values alternate, read every second term separately.',
    'In 3, 7, 13, 21, the jumps are 4, 6 and 8.|Each jump grows by 2, so the next one is 10.|Add 10 to 21. The next term is 31.',
    'Test multiplication when the numbers grow rapidly. Some series multiply first and then add a fixed number.',
    'Start|3|+4|7|+6|13|+8|21|+10|31', `
    Continue the series 6, 11, 18, 27, 38, …|51|49|50|53|The jumps are 5, 7, 9 and 11. Add 13 to 38.
    Find the next term in 4, 9, 19, 39, …|79|78|80|69|Double each term and add 1. The next value is 2 × 39 + 1.
    Find the missing number in 2, 20, 5, 17, 8, 14, __, 11.|11|9|12|10|The odd positions rise by 3 from 2. The even positions fall by 3 from 20.
    Find the missing term in 1, 8, 27, __, 125, 216.|64|54|81|72|The numbers are cubes from 1³ to 6³. The fourth cube is 4 × 4 × 4.`);

  lesson('Letter and word series',
    'Use alphabet positions for letters. A is 1, M is 13 and Z is 26. For a series of words, look for a real order such as time, size, intensity or a process.',
    'Consider B, E, I, N, …|Their positions are 2, 5, 9 and 14. The gaps grow from 3 to 4 to 5.|Move 6 places from N to T, the 20th letter.',
    'In groups like AZ, BY, CX, follow each column separately.',
    'B|2|E|5|I|9|N|14|T|20', `
    Continue the sequence A, D, G, J, …|M|L|N|O|Each step advances three alphabet places. J is 10 and M is 13.
    Which pair comes next in AZ, CX, EV, GT, …?|IR|HS|IQ|JR|The first letter advances two places and the second goes back two.
    Complete the growth sequence egg, larva, pupa, __ for a butterfly.|Adult|Seed|Fry|Tadpole|The adult butterfly emerges from the pupa.
    Continue the series of month initials J, M, M, J, S, … starting in January and skipping one month each time.|N|D|O|A|The months are January, March, May, July, September and November.`);

  lesson('Trends and changing rates',
    'A trend describes the overall direction of change. Compare amounts by subtraction. To compare growth rates, divide each change by its own starting amount and multiply by 100.',
    'Shop A grows from 20 to 30 sales. Shop B grows from 40 to 50.|Both gain 10. For A, 10 out of 20 is 50%.|For B, 10 out of 40 is 25%. A grows faster in percentage terms.',
    'An overall upward trend can include a fall in the middle.',
    'A start|20|A growth|50%|B start|40|B growth|25%', `
    Orders over five months were 18, 22, 21, 24 and 27. Which description is accurate?|Up overall with one fall|Up every month|Down overall|Two falls|Only the move from 22 to 21 is a decrease. The final value is higher than the first.
    A class grows from 50 to 60 and another from 80 to 92. Which grows faster in percentage terms?|First class|Second class|Both grow at the same rate|Neither grows|The first grows by 10 ÷ 50 = 20%. The second grows by 12 ÷ 80 = 15%.
    Costs from January to April were 200, 230, 220 and 265. When was the largest monthly rise?|March to April|January to February|February to March|Both rises were equal|The changes are +30, −10 and +45. The last increase is largest.
    A quantity rises by 20% and then falls by 20%. How does it compare with its starting value?|4% lower|Unchanged|4% higher|8% lower|Start with 100. The new value is 120, and 20% of 120 is 24. This leaves 96.`);

  lesson('Word building and dictionary order',
    'For word building, treat each letter as a tile you can use once. Count repeated letters carefully. For dictionary order, compare from the left until you find two different letters.',
    'Can TEA and TREE each be made separately from EARTH?|TEA uses T, E and A once each, so it works.|TREE needs a second E. EARTH has only one.',
    'When one word is the complete beginning of another, the shorter word comes first in a dictionary.',
    'Source|EARTH|TEA|One E|TREE|Two Es|Available|One E', `
    Which word can be formed from TRIANGLE without using any letter twice?|GIANT|TRAINER|LETTER|GLASS|G, I, A, N and T are all present. TRAINER needs two Rs and the other choices also lack tiles.
    Which word cannot be made from EDUCATION using each letter at most once?|EDUCATE|DANCE|COUNT|DATE|EDUCATE needs two Es, but EDUCATION supplies only one.
    Which word appears first in a dictionary?|Candle|Candy|Canvas|Canopy|After “can”, d comes before o and v. Between candle and candy, l comes before y.
    Which word is third in dictionary order among stone, stop, store and stool?|Stop|Store|Stone|Stool|The first three letters match. Comparing n, o, p and r gives stone, stool, stop, store.`);
  lesson = unit('logic', 'Codes and careful observation');
  lesson('Letter coding and decoding',
    'A code replaces each letter using a rule. Write the original and coded words together. Find what happens at every position. Decoding reverses that operation.',
    'CAT becomes DBU. C moves to D, A to B and T to U.|All letters move forward once. To code DOG, move D, O and G forward.|You get EPH. To recover DOG, move back one place.',
    'If a shift goes past Z, restart at A. Check for alternating shifts and reverse order too.',
    'Original|DOG|D + 1|E|O + 1|P|G + 1|H', `
    Each letter moves two places forward, wrapping after Z. How is ZEBRA written?|BGDTC|BGDTA|BGCST|AFCSB|Z wraps to B. E, B, R and A move to G, D, T and C.
    If each original letter moved one place forward, decode USBJO.|TRAIN|TRAIL|TRAINY|USAIN|Move U, S, B, J, O back one place each to obtain T, R, A, I, N.
    A code reverses the word and then moves each letter forward once. What is the code for LAMP?|QNBM|MBNQ|PMAL|QOAM|Reverse LAMP to PMAL. Add one to each letter to get QNBM.
    Replace A with Z, B with Y and so on through the opposite alphabet. What does BAD become?|YZW|YZV|XZW|CBE|Opposite letters have positions totalling 27. B pairs with Y, A with Z and D with W.`);

  lesson('Number codes and shared words',
    'A number code might join letter positions or add them. A language code replaces whole words with tokens. If two sentences share exactly one word, their common token identifies it.',
    '“Red kite” is “ka mu” and “red ball” is “ta ka”.|The only repeated word is red and the repeated token is ka.|Red is ka. By elimination, kite is mu and ball is ta.',
    'A single sentence may leave two words interchangeable. Wait for another clue.',
    'Shared|Red|Shared code|ka|Kite|mu|Ball|ta', `
    With A = 1 to Z = 26, what is the sum of the positions in CODE?|27|25|26|28|C = 3, O = 15, D = 4 and E = 5. Their sum is 27.
    Each letter is its two-digit position from A = 01 to Z = 26. What is the code for BAD?|020104|020401|010204|020103|Read the positions in order as 02, 01 and 04.
    In a language, “hot tea” is “pa mi” and “tea cup” is “zo mi”. Which token means cup?|zo|mi|pa|Cannot be determined|The shared word tea means mi. This leaves zo for cup.
    “Birds fly high” is “di se ta”, “birds like rain” is “po ta ra” and “fly away” is “di ko”. What means high?|se|di|ta|ko|The common tokens give birds = ta and fly = di. The remaining token in the first message is se.`);

  lesson('Uppercase, lowercase and roll numbers',
    'Turn a long code into a checklist. Compare letter case, count the digits, then test any range or divisibility condition. A capital letter and its lowercase form can have different codes.',
    'A centre needs a capital letter, a lowercase letter and exactly three digits.|In Kg071, K and g have the right cases. The final part has three digits.|Kg071 qualifies. KG071 fails because both letters are capitals.',
    'Keep leading zeroes. A roll number is an identifier, even when it contains only digits.',
    'Capital|K|Lowercase|g|3 digits|071|Valid|Kg071', `
    Which code has the exact pattern lowercase, uppercase, digit, digit, lowercase?|qR09s|Qr09s|qR9s|qR09S|q is lowercase, R uppercase, 0 and 9 are digits, and s is lowercase.
    Centre B accepts roll numbers starting with 38 and ending in an even digit, with six digits in total. Which qualifies?|380614|381615|38016|830614|380614 has six digits, starts with 38 and ends in 4.
    If A = 1, a = 2, B = 3 and b = 4, what does bAaB become?|4123|4213|3124|4132|Convert b, A, a and B to 4, 1, 2 and 3 in this exact order.
    Centre K gets rolls 1401 through 1500 inclusive. Which pair both belong there?|1401 and 1500|1400 and 1499|1490 and 1501|1399 and 1401|Both end points count. Every other pair contains at least one roll outside the range.`);

  lesson('Indexing with a grid',
    'An index locates an item. If the first digit is the row and the second is the column, move down to the row before moving across to the column. Check whether counting begins at 0 or 1.',
    'Row 1 reads A B C. Row 2 reads D E F.|To decode 23, choose row 2 and its third item.|That item is F. Code 12 gives B.',
    'A repeated letter may have more than one valid address. Check each option as a whole.',
    'Row 1|A B C|Row 2|D E F|Code|23|Letter|F', `
    Rows 1 and 2 are K L M and N O P. Columns start at 1. Using row then column, what is 22?|O|L|N|P|Row 2 is N O P. O is its second entry.
    Rows 1, 2 and 3 read C A T, D O G and H E N. With columns from 1, which row-column codes spell TEN?|13 32 33|31 23 33|13 23 32|13 22 31|T is in row 1, column 3. E and N are in row 3, columns 2 and 3.
    Row 0 reads P Q R. Row 1 reads S T U. Columns start at 0. In row-column notation, what is 10?|S|T|P|Q|Row 1 is the second row and column 0 is its first entry, S.
    Row 1 is X A B and row 2 is C D A. Columns begin at 1. Which two row-column codes both mean A?|12 and 23|21 and 23|12 and 32|13 and 22|A occurs at row 1 column 2 and row 2 column 3.`);

  lesson('Address, date and city matching',
    'Fast matching comes from comparing small pieces. Split an address into unit, street, city and PIN. For a schedule, find the row in which the date and city match together.',
    'The record is 18B, Lake Road, Pune 411001.|The copy says 18B, Lake Road, Pune 411010. The first three fields match.|The last two digits are reversed. Reject the copy.',
    'Compare from the right when the beginnings look alike. Check whether dates use day–month or month–day order.',
    'Unit|18B|Road|Lake Road|Original|411001|Copy|411010', `
    Match this address exactly. 27A, Park Lane, Kochi 682001|27A, Park Lane, Kochi 682001|27A, Park Lane, Kochi 682010|27A, Park Road, Kochi 682001|72A, Park Lane, Kochi 682001|Check the house number, street type and the last three PIN digits, in that order.
    A schedule lists Pune on 12 May, Patna on 21 May and Surat on 12 June. Which entry matches?|21 May, Patna|12 June, Patna|21 May, Pune|12 May, Surat|The date 21 May and the city Patna occur in the same entry.
    The file says 04/09/2026 in day/month/year format and Jaipur. Which entry matches?|4 September 2026, Jaipur|9 April 2026, Jaipur|4 September 2026, Jodhpur|4 September 2025, Jaipur|The day is 4 and the ninth month is September. The city and year must also match.
    The original reads “Block D, 61 Hill Road, Ranchi 834001”. A copy says “Block D, 16 Hill Road, Ranchi 834001”. Which field changed?|House number|Block|PIN|City|The house number changes from 61 to 16. All other fields agree.`);

  lesson('Visual memory and fine differences',
    'Group a long sequence into chunks of two or three. Say the chunks silently, look away and rebuild them. In a comparison task, check the position of one distinguishing feature at a time.',
    'Study ◆○●  ▲□★  ◇■△, then cover it.|Recall the first group as diamond, hollow circle, filled circle.|The middle group begins with a filled triangle. Its second shape is a hollow square.',
    'Cover the source after a few seconds to practise recall. For accuracy drills, use it again to verify your answer.',
    'First|◆○●|Middle|▲□★|Last|◇■△|Fifth|□', `
    Study ● □ ▲ ○ ◆ ■. Which symbol was immediately before the diamond?|○|▲|□|■|The end of the sequence reads hollow circle, diamond, filled square.
    Find the exact copy of ◇▲○■●△.|◇▲○■●△|◇▲●■○△|◆▲○■●△|◇△○■●▲|Check the hollow diamond first, then the filled triangle and the two circles.
    Compare 8P4K2M7R with 8P4K7M2R. How many positions differ?|2|1|3|4|The fifth and seventh positions exchange 2 and 7. All other symbols match.
    Memorise B7 Q3 M8 D2. Which group was second from the right?|M8|Q3|D2|B7|Count from the right. D2 is first, then M8.`);

  lesson('Numerical and symbolic operations',
    'A puzzle can change the meaning of a sign. Substitute every sign on a fresh line before calculating. Apply normal order of operations unless the question supplies a different order.',
    'Suppose ★ means plus and ◆ means multiply. Evaluate 4 ★ 3 ◆ 2.|Substitute to get 4 + 3 × 2. Multiply 3 by 2 first.|Add 4 to 6 to get 10.',
    'Replace signs simultaneously. If plus and minus swap, avoid changing a newly replaced sign a second time.',
    'Coded|4 ★ 3 ◆ 2|Replace|4 + 3 × 2|Multiply|4 + 6|Result|10', `
    If A means ÷ and B means +, find 24 A 6 B 7.|11|13|4|17|Replace the letters to get 24 ÷ 6 + 7 = 4 + 7.
    Interchange + and × in 6 + 2 × 5. Use the usual order of operations. What is the result?|17|16|40|42|The new expression is 6 × 2 + 5 = 12 + 5.
    If a ◆ b means a² − b, what is (5 ◆ 4) ◆ 20?|421|1|401|441|First get 25 − 4 = 21. Then calculate 21² − 20 = 421.
    Which sign makes 36 ÷ 6 __ 3 + 2 = 20 true?|×|+|−|÷|36 ÷ 6 gives 6. Multiplying by 3 gives 18, then adding 2 gives 20.`);
  lesson = unit('logic', 'Visual and spatial reasoning');
  lesson('Figural analogy and classification',
    'Separate a figure into features. Check shape, direction, fill, count and position. For an analogy, repeat only the features that changed. For classification, find the common feature of three figures.',
    'A hollow triangle △ changes to a filled triangle ▲.|Its outline and orientation stay the same. Only the fill changes.|Apply that to a hollow diamond ◇ to get ◆.',
    'Count the symbols before examining their details. A missing item often rules out an option immediately.',
    'Before|△|After|▲|New input|◇|New output|◆', `
    If □○ becomes ■● by filling both shapes, what does △◇ become?|▲◆|△◆|◆▲|▲◇|Keep the order and fill both outlines.
    If ▲○■ becomes ■○▲ by reversing positions, what does ◆□● become?|●□◆|□●◆|◆●□|●◆□|The middle square stays in place while the outer symbols swap.
    Which pair differs from the other three in shape rather than fill alone?|◇●|○●|□■|△▲|The first pair changes a diamond to a circle. In each other pair the shape stays the same.
    A triangle pointing up turns a quarter turn clockwise to point right. Which way will a left-pointing triangle point after the same turn?|Up|Down|Left|Right|Clockwise rotation takes left to up, then right, then down.`);

  lesson('Figural series and missing patterns',
    'Read a series from left to right. Track one feature through all frames, then track the next. In a matrix, compare a complete row with the incomplete row and check the columns as well.',
    'Study ▲, ▷, ▼, ◁, …|The direction turns clockwise by a quarter turn each time. The fill alternates solid and hollow.|The fifth figure points up and is solid, so choose ▲.',
    'When one symbol stays fixed, use it as a reference for the others.',
    '1|▲|2|▷|3|▼|4|◁|5|▲', `
    Which symbol comes next in ○, ●, □, ■, △, …?|▲|○|◇|□|Each hollow figure is followed by its filled version.
    Continue the rotation ▲, ▶, ▼, ◀, ▲, …|▶|◀|▼|▲|Every step rotates the triangle clockwise through 90 degrees.
    Complete the rows. The first is ○, ○○, ○○○. The second is ◆, ◆◆, __.|◆◆◆|◆◆|◇◇◇|◆◇◆|Each row repeats the same shape one, two and then three times.
    A grid has the rows ● □ △, □ △ ● and △ ● __. Which shape completes it?|□|●|△|■|Each row moves the first item to the end. Each column also has one of each shape.`);

  lesson('Mirror and water images',
    'A mirror standing at the right edge exchanges left and right. A reflection in water exchanges top and bottom. The distance of every point from the mirror line stays the same.',
    'Place a mirror to the right of ▲ ○ ▶.|Read the shapes from the mirror outwards. The right-pointing triangle comes first and turns left.|The circle and upward triangle keep their directions. The image reads ◀ ○ ▲.',
    'With a vertical mirror, reverse the order and reflect each individual shape.',
    'Original|▲ ○ ▶|Right mirror|◀ ○ ▲|Water image|▼ ○ ▶', `
    What is the image of ● ▲ □ in a mirror placed on its right?|□ ▲ ●|□ ▼ ●|● ▼ □|● ▲ □|The order reverses, while all three symbols are symmetric left to right.
    Which is the water image of ▲ ▶ ○ in a horizontal line below it?|▼ ▶ ○|○ ◀ ▲|○ ▶ ▼|▲ ◀ ○|The upward triangle points down. The right-facing triangle and circle keep their shape and order.
    A dot lies 3 cm to the left of a vertical mirror line. How far apart are the dot and its reflected point?|6 cm|3 cm|1.5 cm|9 cm|The reflected point is 3 cm to the right, so the full gap is 3 + 3 cm.
    Reflect ▶ ◆ ◀ in a mirror on the right. What do you see?|▶ ◆ ◀|◀ ◆ ▶|▶ ◆ ▶|◀ ◆ ◀|The triangles swap places and both reverse direction. The result matches the original.`);

  lesson('Paper folding and hole punching',
    'Unfold the paper in reverse order. Each opening reflects the hole across one crease. A hole on that crease stays in the same position, so count distinct points.',
    'Fold a square from left to right, then from bottom to top. Punch the folded paper away from all edges.|Open the horizontal fold first. You see two holes on the right half.|Open the vertical fold. Two matching holes appear on the left, giving four in total.',
    'The doubling shortcut works when every punch passes through all layers and reflected points do not overlap.',
    'Folded|1 punch|First opening|2 holes|Second opening|4 holes', `
    A sheet is folded exactly in half once. One hole is punched through both layers away from the crease. How many holes appear after opening?|2|1|3|4|The two layers separate into two reflected positions.
    Fold a square in half vertically and then horizontally. Punch once through all layers away from the edges. Where are the holes after opening?|One in each quarter|All in the top half|Only on the diagonal|Two in opposite corners|Reflect once in each centre line. Each quarter gets one copy.
    A 10 cm wide sheet is folded about its vertical centre. A puncture is 2 cm from the right edge. Measured from the original left edge, where are the two holes?|2 cm and 8 cm|2 cm and 5 cm|3 cm and 7 cm|4 cm and 6 cm|The first hole is at 10 − 2 = 8 cm. Reflect about 5 cm to get 2 cm.
    A mark is exactly on a single fold line. How many distinct positions does that mark have when reflected in this line?|1|2|3|4|A point on the mirror line is its own reflection.`);

  lesson('Cube nets, dice and painted cubes',
    'A cube has six faces in three opposite pairs. Adjacent faces share an edge. In a straight strip of four faces wrapped around a cube, faces two positions apart are opposite. A painted cube can also be counted by corners, edges and face interiors.',
    'Paint the outside of a cube, then cut it into 3 × 3 × 3 equal cubes.|Eight corners have three painted faces. Each of the 12 edges has one middle cube with two.|Six face centres have one painted face and the central cube has none. The total is 8 + 12 + 6 + 1 = 27.',
    'For n pieces along each edge, the unpainted core has (n − 2)³ cubes when n is at least 2.',
    '3 painted|8|2 painted|12|1 painted|6|0 painted|1', `
    Four faces A, B, C, D form a straight strip around the sides of a cube. Which face is opposite B?|D|A|C|The top|A and C are B’s neighbours. D is two steps away.
    A die shows 1 touching 2, 3, 4 and 6 in different views. Which number must be opposite 1?|5|6|4|3|Each face has four neighbours. The only remaining number is 5.
    A cube painted on all six faces is cut into 4 × 4 × 4 small cubes. How many have exactly two painted faces?|24|8|16|32|There are 12 edges. Each has 4 − 2 = 2 cubes away from corners, giving 24.
    A cube painted on all faces is cut into 5 × 5 × 5 small cubes. How many have no paint?|27|9|36|64|The unpainted interior has side 5 − 2 = 3. It contains 3³ = 27 cubes.`);

  lesson('Embedded figures and counting shapes',
    'An embedded figure uses lines already present in a larger drawing. Extra lines may cross it. Trace the required edges and count each size separately. To count rectangles on a complete grid, choose two horizontal and two vertical lines.',
    'Draw a square with one horizontal and one vertical line through its centre.|The 2 × 2 grid contains four small squares.|The outside border is one more square. The total is five.',
    'An outline still counts when a line crosses its middle. A broken or missing edge does not count.',
    'Grid|⊞|Small squares|4|Large square|1|Total|5', `
    In the figure ⊠, the outer square has both diagonals. Which shape can you trace using the top side and two lines to the centre?|Triangle|Circle|Pentagon|Curved arch|The two half-diagonals meet at the centre and the top edge closes a triangle.
    How many squares are in a complete 3 × 3 grid of equal square cells?|14|9|12|16|There are 9 unit squares, 4 squares of side 2 and 1 outer square.
    A 2 × 1 grid is made of two unit squares side by side. How many rectangles are there, including squares?|3|2|4|6|Count the two cells and the whole outline.
    How many triangles are formed by drawing both diagonals inside a square?|8|4|6|10|Four small triangles meet at the centre. Each of the two diagonals also divides the square into two larger triangles.`);

  lesson('Directions and shortest distance',
    'Draw north at the top of a small map. Right and left turns depend on the direction you face. For distances, cancel opposite moves first. The remaining perpendicular steps form a right triangle.',
    'Walk 6 m east, then 8 m north.|The route is 14 m long, but the direct distance is the diagonal.|Use 6² + 8² = 100. The square root is 10 m, towards the north-east.',
    'The final direction you face and your position relative to the start can differ.',
    'East|6 m|North|8 m|Walked|14 m|Direct|10 m', `
    You face west, turn right and then turn 180 degrees. Which way do you face?|South|North|East|West|A right turn from west points north. A half turn then points south.
    A walker goes 9 m east, 12 m south and 4 m west. What is the shortest distance to the start?|13 m|17 m|25 m|15 m|The net move is 5 m east and 12 m south. The diagonal is √(25 + 144) = 13.
    A is north of B. C is directly west of A. Which way is C from B?|North-west|South-east|North-east|South-west|Start at B, move up to A and left to C.
    After 5 km north, 5 km east and 5 km south, how far and in which direction is the start from you?|5 km west|5 km east|15 km west|5 km north|The north and south legs cancel. You are east of the start, so the start is west of you.`);
  lesson = unit('logic', 'Solving problems');
  lesson('Family relationships',
    'Draw one row per generation. Keep siblings on the same row and children below parents. Start from the person after “of” or “to” in the final question, then trace the connection.',
    'Meera is Dev’s mother. Ravi is Meera’s brother.|Start at Dev, move up to his mother Meera and across to her brother Ravi.|Ravi is Dev’s maternal uncle. Dev is Ravi’s nephew.',
    'Use the relationship words to establish gender. A name alone is insufficient evidence.',
    'Child|Dev|Mother|Meera|Her brother|Ravi|Relation|Uncle', `
    P is Q’s sister. Q is R’s father. How is P related to R?|Paternal aunt|Mother|Maternal aunt|Sister|P is the sister of R’s father, so she is R’s paternal aunt.
    Asha is a woman. She says, “His mother is the only daughter of my mother.” Who is he to Asha?|Son|Brother|Father|Nephew|Asha is her mother’s only daughter. The boy’s mother is therefore Asha.
    B is A’s father. C is B’s mother. How is C related to A?|Paternal grandmother|Maternal grandmother|Aunt|Sister|C is the mother of A’s father.
    If X + Y means X is the father of Y and X × Y means X is the sister of Y, what does P × Q + R make P to R?|Aunt|Parent|Grandparent|Cousin|P is the sister of Q, who is R’s father. This makes P an aunt.`);

  lesson('Ranking and seating arrangements',
    'If one person holds two ranks from opposite ends, add those ranks and subtract one because you counted that person twice. For seating questions, mark the fixed positions before placing relative clues.',
    'Anu is 6th from the left and 9th from the right.|Five people stand to her left and eight to her right.|Add 5 + 1 + 8. There are 14 people.',
    'People strictly between two positions equal the difference of positions minus one. At a circular table facing the centre, a person’s left is clockwise.',
    'Before Anu|5|Anu|1|After Anu|8|Total|14', `
    Ravi is 13th from the top and 18th from the bottom, with no ties. How many are ranked?|30|31|29|32|Add 13 + 18 and subtract 1 to count Ravi once.
    In a row of 42, Neha is 11th from the left. What is her rank from the right?|32nd|31st|33rd|30th|Use 42 − 11 + 1 = 32.
    Five people face north. E is at the left end, D at the right end, B in the middle and A immediately left of B. Who sits between B and D?|C|A|E|No one|The order from left to right is E, A, B, C, D.
    A, B, C and D sit in that clockwise order around a round table facing the centre. Who is immediately to B’s right?|A|C|D|Cannot be determined|For someone facing inward, right goes anticlockwise. B’s anticlockwise neighbour is A.`);

  lesson('Arithmetical reasoning',
    'Translate each clue into a quantity with a unit. When two kinds of objects have different values, first imagine every object has the smaller value. The extra amount tells you how many larger ones there are.',
    'There are 10 bicycles and tricycles altogether with 24 wheels.|Ten bicycles alone would have 20 wheels. The extra 4 wheels each replace one bicycle with a tricycle.|There are 4 tricycles and 6 bicycles. Check with 4 × 3 + 6 × 2 = 24.',
    'For age problems the difference in ages stays fixed, while their ratio changes.',
    'All bicycles|20 wheels|Extra|4 wheels|Tricycles|4|Bicycles|6', `
    A box has 15 coins of ₹2 and ₹5, worth ₹54 altogether. How many ₹5 coins are there?|8|7|9|6|Fifteen ₹2 coins total ₹30. The extra ₹24 comes in steps of ₹3, giving 8 larger coins.
    A father is three times his son’s age. In 10 years he will be twice the son’s age. How old is the son now?|10 years|5 years|15 years|20 years|Let the son be x. Then 3x + 10 = 2(x + 10), so x = 10.
    A bell takes 12 seconds to strike 5 times with equal gaps. How long does it take to strike 9 times from the first strike to the last?|24 seconds|27 seconds|21 seconds|30 seconds|Five strikes have four gaps of 3 seconds each. Nine strikes have eight gaps.
    In a hall of 9 people, every pair shakes hands once. How many handshakes occur?|36|72|45|81|Each of 9 people meets 8 others. Divide 9 × 8 by 2 because each pair was counted twice.`);

  lesson('Calendars and clocks',
    'A week repeats every seven days. Divide the gap in days by 7 and move only the remainder. On a clock the minute hand moves 6° each minute and the hour hand moves 0.5° each minute.',
    'At 3 o’clock the hour hand is 90° from 12.|At 3.30 it has moved another 15°, so its position is 105°. The minute hand is at 180°.|Subtract the positions to find the smaller angle of 75°.',
    'A leap year is divisible by 4. A century year must also be divisible by 400. For a smaller clock angle above 180°, subtract it from 360°.',
    'At 3.30|Half past three|Hour hand|105°|Minute hand|180°|Gap|75°', `
    If today is Tuesday, what day will it be 45 days from today?|Friday|Thursday|Saturday|Monday|45 leaves remainder 3 when divided by 7. Move three days forward from Tuesday.
    Which of these century years is a leap year?|2000|1900|2100|2200|Only 2000 is divisible by 400.
    Find the smaller angle between the clock hands at half past six.|15°|0°|30°|45°|The minute hand is at 180° and the hour hand has moved from 180° to 195°.
    If 1 January is Monday in an ordinary year, what day is 1 January the next year?|Tuesday|Wednesday|Sunday|Monday|365 days make 52 full weeks and one extra day.`);

  lesson('Venn diagrams and overlapping groups',
    'Picture each group as a circle. In the overlap, put people who belong to both groups. Fill that region first. To count everyone in either group, add the two totals and remove one copy of the overlap.',
    'Of 40 students, 22 play cricket, 18 play football and 8 play both.|The separate regions are 22 − 8 = 14 for cricket only and 18 − 8 = 10 for football only.|At least one sport has 14 + 8 + 10 = 32 students. The other 8 play neither.',
    '“Exactly one” excludes the overlap altogether. “At least one” includes it once.',
    'Cricket only|14|Both|8|Football only|10|Neither|8', `
    Of 60 students, 35 read Hindi, 28 read English and 12 read both. How many read neither?|9|11|12|7|At least one language has 35 + 28 − 12 = 51 readers. Subtract from 60.
    Of 50 people, 30 prefer tea, 25 prefer coffee and 10 prefer both. How many prefer exactly one?|35|45|15|40|Tea only is 20 and coffee only is 15. Add the two separate regions.
    All roses are flowers and all flowers are plants. Which diagram fits?|Three nested circles|Three separate circles|Two separate circles inside a third|Three circles with only partial overlaps|The rose set fits entirely inside flowers, and flowers inside plants.
    In a group of 40, 25 swim and 23 cycle. Everyone does at least one. How many do both?|8|2|15|17|The total of the two groups is 48. Eight people were counted twice.`);

  lesson('Syllogisms and conclusions',
    'A syllogism asks what must follow from supplied statements. “All A are B” puts A inside B. “Some A are B” guarantees at least one shared member. “No A are B” keeps the sets apart.',
    'All sparrows are birds. No bird is a mammal.|Place sparrows inside birds. Draw mammals separately from birds.|No sparrow can be a mammal. The separation applies to everything in the bird circle.',
    '“All A are B” cannot automatically be reversed. A possible conclusion needs stronger evidence to become a certain conclusion.',
    'Inside|Sparrows|Larger set|Birds|Separate|Mammals|Shared|None', `
    All pens are tools. Some pens are blue. Which statement must be true?|Some tools are blue|All tools are pens|All pens are blue|No tool is blue|The blue pens are members of the tool group, proving that at least some tools are blue.
    No metals are fruits. Some gifts are metals. What must follow?|Some gifts are not fruits|No gifts are fruits|All gifts are metals|Some fruits are metals|The gifts that are metals cannot be fruits. Other gifts remain unknown.
    Some writers are singers. Some singers are dancers. What can we conclude about writers and dancers?|Their overlap is uncertain|Some writers must be dancers|No writer can dance|All dancers are writers|The two groups of singers could be completely different people.
    All X are Y. All Y are Z. Some X exist. Which conclusion follows?|Some Z are X|All Z are X|No X are Z|No Y are X|Every existing X belongs to Z through Y, so at least one Z is an X.`);

  lesson('Inferences and critical thinking',
    'An inference follows from evidence. An assumption is a hidden idea an argument needs. To test an assumption, imagine the opposite and check whether the argument still works.',
    'A school adds a late bus and predicts that more pupils will attend evening clubs.|The prediction assumes that travel home prevented at least some pupils from attending.|If everyone already had transport and only fees kept them away, the new bus would have less effect.',
    'A change that happens after an event may have other causes. Look for comparison groups and missing information.',
    'Observation|Low attendance|Change|Late bus|Assumption|Travel is a barrier|Prediction|More pupils', `
    A notice says only identity-card holders may enter. Nila entered in full compliance. What follows?|Nila held an identity card|Nila works there|All card holders entered|Nila was the first to arrive|Holding a card is necessary for compliant entry. Nothing states Nila’s job or arrival time.
    Sales rose after a shop changed its sign. What would most weaken the claim that the sign alone caused the rise?|A large festival began the same day|The sign used blue paint|The shop has windows|The owner liked the sign|A festival could independently raise sales. The timing leaves another explanation open.
    A town proposes wider cycle lanes to reduce car use. Which assumption connects the proposal to the goal?|Some drivers would switch to cycling|Every resident owns a bicycle|Cars use no fuel|All roads are equally wide|The plan needs at least some current drivers to change how they travel.
    A survey asks only members of a running club about the city’s favourite sport. What is the main concern?|The sample may be biased|The survey uses a question|The city has roads|Sport cannot be studied|Club members may prefer running more often than residents generally do.`);

  lesson('Judgement and decision making',
    'List compulsory conditions before checking preferences. Distinguish “and”, which requires both conditions, from “or”, which usually accepts either or both. If information is missing, identify what you still need.',
    'A course requires at least 60 marks and either a project or an interview.|Sam scored 60, submitted a project and missed the interview.|He qualifies. The mark meets the minimum and the project satisfies the second requirement.',
    'Test boundary values. “At least 18” includes 18, while “above 18” excludes it.',
    'Marks|60 of 100|Project|Yes|Interview|No|Decision|Eligible', `
    A prize requires at least 80 marks and attendance above 90%. Which candidate qualifies?|80 marks, 91% attendance|81 marks, 90% attendance|79 marks, 99% attendance|80 marks, 89% attendance|80 is enough for marks, but attendance must exceed 90%.
    A trip must cost at most ₹500 and take under 4 hours. Which option meets both conditions?|₹500, 3.5 hours|₹450, 4 hours|₹510, 3 hours|₹400, 4.5 hours|The cost ceiling includes ₹500. The time limit excludes exactly 4 hours.
    A pass is issued only after checking age and address. The address is confirmed but the age record is missing. What is the best next action?|Request age evidence|Approve automatically|Guess the age|Reject the address|Only one required fact is missing. Verify it before deciding.
    A centre must cover five desks with one worker each during the same hour. Each worker can cover only one desk. Three workers are confirmed. What is the minimum extra staff needed?|2|1|3|5|The five simultaneous desks require five workers. Subtract the three already confirmed.`);

  lesson('Emotional and social intelligence',
    'Emotional intelligence includes recognising your own reactions and understanding other people’s feelings. Social intelligence helps you choose a response that respects others while solving the problem.',
    'A teammate interrupts you twice in a meeting and you feel angry.|Pause and name the feeling. Ask to finish the point, then invite their response.|If the pattern continues, discuss it privately using specific examples and agree how to take turns.',
    'Prefer a practical response that protects dignity, checks facts and addresses the task. Escalate serious concerns appropriately.',
    'Notice|Frustration|Pause|Take a breath|Respond|Ask for a turn|Follow up|Agree a plan', `
    A new colleague privately admits they do not understand a form. What is the most constructive first response?|Ask where they are stuck and demonstrate one entry|Announce the problem to everyone|Finish every future form for them|Ignore the request|A specific example builds independence while respecting privacy.
    Two team members disagree about a deadline. What should the coordinator do first?|Hear both accounts and check the agreed schedule|Choose the louder speaker|Cancel the project|Assign blame publicly|Listening and checking the record establish shared facts before action.
    You receive sharp criticism and feel angry. What response is most likely to help?|Pause and ask for a specific example|Reply with a personal insult|Delete the work immediately|Forward an angry message to the group|A pause reduces impulsive reactions. A concrete example helps you evaluate the feedback.
    A quiet group member is repeatedly interrupted. What is an inclusive response?|Invite them to finish and give others turns|Speak on their behalf without asking|End the discussion immediately|Assume they have no ideas|This gives the member a fair opportunity to contribute while keeping the discussion open.`);
  lesson = unit('eng', 'Building a sentence');
  lesson('Subjects, verbs and objects',
    'A complete statement usually needs a subject and a verb. The subject tells us who or what the sentence is about. An action verb may take an object, the thing or person receiving the action.',
    'Read “The young chef sliced the mango.” Ask who did the action.|The young chef is the subject. The action word sliced is the verb.|Ask “sliced what?” The mango is the object.',
    'Some verbs need no object. “The baby slept” already expresses a complete idea.',
    'Subject|The young chef|Verb|sliced|Object|the mango.', `
    Identify the subject in “The keys near the window belong to Ria.”|The keys near the window|The window|Ria|Belong|The entire phrase names what belongs to Ria. Its main noun is keys.
    Which word is the main action verb in “The children quickly packed their bags”?|packed|quickly|children|bags|Packed tells what the children did. Quickly tells how.
    Find the direct object in “The coach praised the players after the match.”|the players|the match|the coach|after|Ask whom the coach praised. The answer is the players.
    Which option is a complete statement on its own?|The last train arrived.|After the last train arrived.|Waiting for the last train.|The last train at the station.|The first option has a subject and a finite verb. The clause starting with after needs a main clause.`);

  lesson('Nouns, pronouns and quantity',
    'A noun names something. A pronoun stands in for a noun. Use subject forms such as I, he and they before a verb when they act as its subject. Use me, him and them as objects or after a preposition.',
    'Consider “The coach selected Rina and I.”|Remove Rina for a moment. “The coach selected I” sounds wrong because the verb needs an object.|Use me, then restore the name. “The coach selected Rina and me.”',
    'Countable items take many or fewer. Uncountable nouns such as advice, furniture and water usually take much or less.',
    'Subject|They|Action|selected|Object|me|After a preposition|for me', `
    The manager spoke to Ritu and __ after the meeting.|me|I|my|mine|To is a preposition and takes the object pronoun me.
    The second draft contains __ spelling mistakes than the first.|fewer|less|little|much|Mistakes can be counted individually, so fewer is the standard comparative.
    Which sentence is correct in standard English?|She gave me some advice.|She gave me an advice.|She gave me many advices.|She gave me a few advices.|Advice is uncountable. You can also say a piece of advice.
    The two boys repaired the boat by __.|themselves|himself|ourselves|itself|The reflexive pronoun refers to two boys, so the plural themselves fits.`);

  lesson('Articles and determiners',
    'Use a or an when introducing one nonspecific countable thing. Choose by sound. Use the when the reader can identify the particular thing. A plural noun used in a general sense often needs no article.',
    '“I met __ engineer. __ engineer showed me a map.”|Engineer begins with a vowel sound and appears for the first time, so use an.|The second mention refers to that same person. Write “The engineer showed me a map.”',
    'University begins with a “y” sound and takes a. Hour starts with a vowel sound and takes an.',
    'First mention|an engineer|Known person|the engineer|Consonant sound|a unit|Vowel sound|an hour', `
    They waited for __ hour before the show began.|an|a|any|many|The h in hour is silent, so the word starts with a vowel sound.
    She hopes to study at __ university in Pune. No particular university has been chosen.|a|an|the|no article|University starts with the consonant sound heard at the start of you.
    I saw a kitten by the gate. __ kitten had a white tail.|The|An|A few|Many|The second sentence refers to the particular kitten already introduced.
    Which sentence makes a correct general statement about all tigers?|Tigers are mammals.|A tigers are mammals.|An tigers are mammals.|Tigers are a mammals.|The plural nouns tigers and mammals express a general fact without an article.`);

  lesson('Subject–verb agreement',
    'A singular subject normally takes a singular verb. In the simple present, he works but they work. Ignore extra words between the main noun and its verb. Each, either and neither used alone take singular verbs in formal exam English.',
    'Choose the verb in “The box of pencils is or are missing.”|The main noun is box. The phrase of pencils describes the box.|There is one box, so write “The box of pencils is missing.”',
    'With either…or and neither…nor, a verb normally agrees with the nearer subject when the two differ in number.',
    'Main noun|box|Extra words|of pencils|Verb|is|Result|is missing', `
    Each of the candidates __ a form to complete.|has|have|are|were|Each is singular even though candidates is plural.
    Neither the principal nor the teachers __ available today.|are|is|has|was|With neither…nor, the nearer subject teachers is plural.
    A list of approved books __ on the noticeboard.|is|are|have|were|The subject is one list. The plural books belongs to the phrase beginning with of.
    The number of visitors __ risen this month.|has|have|are|were|The number describes one figure and takes has. A number of visitors would usually take a plural verb.`);

  lesson('Time and tense',
    'Use the simple present for habits, the present continuous for an action happening now and the simple past for finished events at a stated past time. A tense combines the verb form with the time clues in the sentence.',
    'Compare “Mina walks to school” with “Mina is walking to school now.”|The first describes a routine. The second shows a current action.|For a finished event yesterday, use “Mina walked to school yesterday.”',
    'After did or did not, use the base verb. “Did she go?” already shows past time through did.',
    'Every day|walks|Right now|is walking|Yesterday|walked|Tomorrow|will walk', `
    She usually __ the first bus to work.|takes|take|taking|has taking|Usually signals a habit. The singular subject she takes the form takes.
    Look! The children __ across the field right now.|are running|runs|were run|has run|Right now calls for the present continuous with the plural subject children.
    We __ that museum last Sunday.|visited|have visited|visiting|visits|Last Sunday is a finished past time. The simple past is appropriate.
    Did you __ the email yesterday?|receive|received|receiving|receives|The auxiliary did carries the past tense, so the main verb stays in its base form.`);

  lesson('Perfect tenses, since and for',
    'Use have or has plus the past participle for a past event connected to now. Use had plus the participle to look back from another past point. Since names a starting point and for describes a duration.',
    '“By the time I arrived, the train __.” The departure happened before my arrival.|Use the past perfect for the earlier event. The participle of leave is left.|Write “By the time I arrived, the train had left.”',
    'Use “since Monday” for a starting point and “for three days” for a length of time.',
    'Earlier event|had left|Later event|arrived|Starting point|since May|Duration|for a year', `
    We have lived here __ 2018.|since|for|during|from then|2018 marks the starting point of a period continuing to the present.
    She has been studying __ three hours.|for|since|from|by|Three hours is a duration, so use for.
    By the time the police arrived, the thief __ already escaped.|had|has|is|will|The escape was completed before another past event. The past perfect needs had.
    By next Friday, I __ the entire course. Choose the future perfect form.|will have completed|will complete|had completed|have completed|Future perfect uses will have plus a past participle to describe completion by a future point.`);

  lesson('Adjectives, adverbs and comparisons',
    'An adjective describes a noun or a state, as in “a careful driver” or “she looks tired”. An adverb often tells how an action happens. Use a comparative to compare two things and a superlative to pick one out of a group.',
    'In “Asha spoke confident”, ask what confident describes.|It describes how she spoke. The adverb form is confidently.|Write “Asha spoke confidently.” In “Asha felt confident”, the adjective describes Asha herself.',
    'Use one comparative marker. Choose either better or more useful. Avoid “more better”.',
    'Noun|careful driver|Action|drives carefully|Two|better|Whole group|best', `
    The violinist performed __ at the concert.|beautifully|beautiful|beauty|beautify|An adverb is needed to describe how the violinist performed.
    This soup tastes __.|delicious|deliciously|delightfully deliciously|deliciousness|Tastes links the soup to its quality. An adjective describes the soup.
    Of the two routes, this is the __ one.|shorter|shortest|most short|more shorter|A comparison between two routes takes the comparative shorter.
    Mount Everest is the __ mountain above sea level.|highest|higher|most high|more higher|The sentence singles out one mountain from the whole group, so use the superlative highest.`);

  lesson('Prepositions and conjunctions',
    'Prepositions show relationships such as time, place and direction. Think of at for a precise time, on for a day and in for a month. Conjunctions connect ideas and indicate a reason, a contrast or a condition.',
    '“The match continued __ it was raining.”|The rain gives a reason to expect the game to stop, so the sentence shows contrast.|Use although before the clause “it was raining”. With a noun, write “despite the rain”.',
    'Learn common combinations as units, such as interested in, depend on and good at.',
    'Exact time|at noon|Day|on Friday|Month|in June|Contrast|although', `
    The interview begins __ 10 a.m. __ Monday.|at, on|on, in|in, at|on, at|Use at for a precise time and on for a named day.
    She is interested __ learning Bengali.|in|at|for|with|Interested in is the usual combination. A verb after this preposition takes the -ing form.
    __ the heavy rain, the players completed the match.|Despite|Although|Because|Unless|The noun phrase the heavy rain follows despite. Although would need a clause.
    We took a taxi __ we were running late.|because|unless|despite|whereas|The second clause gives the reason for taking the taxi.`);

  lesson('Modal verbs and conditionals',
    'A modal such as can, may, should or must takes the base verb. A real future condition often uses if plus the simple present, followed by will. An imagined present uses if plus the past form and would.',
    'Consider “If I had more time, I would travel.” The situation is imaginary now.|For a missed chance in the past, use if plus had and a past participle.|Write “If I had left earlier, I would have caught the train.”',
    'Unless usually means if…not. Read the whole sentence to avoid adding a second negative by mistake.',
    'Advice|should rest|Real possibility|if it rains|Imagined now|if I were|Missed chance|if I had left', `
    You should __ your answer before submitting it.|check|checks|checked|checking|Should takes the base form check.
    If it __ tomorrow, we will stay indoors.|rains|will rain|rained|is rain|In this first conditional, the if clause takes the present simple.
    If I __ you, I would decline politely. Choose the formal hypothetical form.|were|am|will be|have been|Were is the standard formal form for this imagined situation.
    If she had seen the sign, she __ the correct exit.|would have taken|would take|will take|takes|This describes a missed past possibility. Use would have plus the past participle taken.`);

  lesson('Infinitives, gerunds and parallel structure',
    'An infinitive often starts with to, as in to swim. A gerund is an -ing form used like a noun, as in “Swimming is fun.” The first verb often decides the form that follows. Match the forms of items in a list.',
    'Read “He enjoys reading, cooking and to cycle.”|Enjoy normally takes an -ing form, and the first two activities already use that form.|Change the last phrase to cycling. The three activities now match.',
    'After look forward to, the word to is a preposition. Write “I look forward to meeting you.”',
    'Enjoy|reading|Decide|to read|After a preposition|reading|List|read, write, speak', `
    The team decided __ the match until Friday.|to postpone|postponing|postponed|to postponing|Decide takes a to-infinitive when it is followed by an action.
    She avoided __ during the lecture.|talking|to talk|talk|to talking|Avoid is followed by the -ing form of a verb.
    We look forward to __ you next week.|meeting|meet|met|have met|The to in look forward to is a preposition, so use meeting.
    Complete the parallel list. He likes hiking, swimming and __.|cycling|to cycling|cycles|cycle|All three activities need matching -ing forms.`);
  lesson = unit('eng', 'Vocabulary in context');
  lesson('Synonyms and context clues',
    'A synonym has the same or nearly the same meaning as another word in a particular context. Guess the meaning from clues, replace the word with each option and read the sentence again.',
    '“The lane was so narrow that two cyclists could barely pass.”|The clue about cyclists describes a shortage of space.|Narrow here means not wide. In “a narrow victory”, the same word means close.',
    'Match the part of speech first. A verb normally needs another verb as its replacement.',
    'Clue|Barely room|Target|Narrow lane|Meaning|Limited width|New context|Close victory', `
    The instructions were concise and took a minute to read. Choose the closest meaning of concise.|Brief|Vague|Lengthy|Incorrect|Concise writing conveys its point in few words. The short reading time supports brief.
    The officer made a diligent search of every drawer. What does diligent mean here?|Thorough|Hasty|Careless|Accidental|Checking every drawer suggests steady and careful effort.
    Her reluctance to speak was clear when she declined the invitation twice. Find the nearest synonym of reluctance.|Unwillingness|Delight|Curiosity|Confidence|Turning down the invitation twice shows unwillingness.
    The rescue team had to abandon the search at nightfall. Which phrase best replaces abandon?|Give up|Set up|Speed up|Look into|Abandon means stop or give up an activity. The sentence indicates the search had to end.
    In “The proposal was feasible within the budget”, feasible most nearly means what?|Practicable|Expensive|Uncertain|Popular|A feasible plan is one that can be carried out with the resources available.`);

  lesson('Antonyms and shades of meaning',
    'An antonym expresses an opposite. First explain what the target word means in this sentence. Then look for the opposite on the same scale, such as scarce and abundant for quantity.',
    '“The new rule is temporary.” It is meant to last for a limited time.|The question asks for the opposite, so look for a word meaning lasting indefinitely.|Permanent is the antonym. Brief and short-lived are close to the original meaning.',
    'Read the instruction again before answering. A close synonym is a common distractor in an antonym question.',
    'Limited time|Temporary|Opposite|Permanent|Very little|Scarce|Opposite|Abundant', `
    Which word is opposite in meaning to scarce in “Clean water was scarce”?|Abundant|Rare|Costly|Limited|Scarce means in short supply. Abundant means present in large quantities.
    Choose the antonym of expand in “The heated metal will expand.”|Contract|Enlarge|Stretch|Soften|Expansion increases size, while contraction reduces it.
    Which word is the opposite of a hostile welcome?|Friendly|Cold|Unkind|Distant|Hostile means unfriendly or antagonistic. Friendly reverses the meaning.
    Choose the antonym of transparent when describing a sheet that allows light to pass through clearly.|Opaque|Clear|Thin|Smooth|An opaque material blocks the passage of light.
    In “an optimistic forecast”, what is the opposite of optimistic?|Pessimistic|Hopeful|Cheerful|Certain|Optimistic expects a favourable outcome. Pessimistic expects an unfavourable one.`);

  lesson('Homonyms, homophones and word choice',
    'A homonym can share a spelling or sound with a word of another meaning. Homophones sound alike but may be written differently, such as right and write. Sentence context tells you which meaning or spelling fits.',
    'In “The boat reached the bank”, the boat is the clue.|Bank means the edge of a river. In “She deposited cash at the bank”, cash changes the meaning.|For a spelling choice such as their or there, decide whether the sentence needs ownership or location.',
    'Affect is commonly a verb meaning influence. Effect is commonly a noun meaning result.',
    'River|bank|Money|bank|Ownership|their|Location|there', `
    The school __ welcomed the new students.|principal|principle|principles|principally|Principal refers to the head of a school. Principle refers to a rule or belief.
    Please buy some __ for the office, including paper and envelopes.|stationery|stationary|station|stationed|Stationery means writing supplies. Stationary means still.
    They left __ umbrellas over __.|their, there|there, their|they’re, there|their, they’re|The first blank needs a possessive form and the second points to a place.
    What does “bark” mean in “The bark of the old tree was rough”?|Outer covering|A dog’s sound|A branch|A leaf|The word tree selects the meaning of protective outer covering.
    The change will __ the timetable. Its full __ is unclear.|affect, effect|effect, affect|affect, affect|effects, effects|The first blank needs a verb meaning influence. The second needs a noun meaning result.`);

  lesson('Spellings and commonly confused letters',
    'Break a long word into manageable parts and check doubled letters. Learn troublesome words in families. For example, the adjective necessary has one c and two s letters, and the noun necessity keeps that pattern.',
    'For accommodation, separate the spelling into ac, com, mo and dation.|Joining the parts puts two c letters and two m letters together.|Compare the full word with the options, checking the ending as well.',
    'For a question asking for the misspelt word, cross out the correct spellings first.',
    'Part 1|ac|Part 2|com|Part 3|mo|Part 4|dation', `
    Which spelling is correct?|Accommodation|Accomodation|Acommodation|Accommadation|Accommodation has two c letters, two m letters and o after the second m.
    Identify the misspelt word.|Seperate|Definite|Relevant|Privilege|The correct spelling is separate. Remember the a between p and r.
    Choose the correctly spelt noun.|Occurrence|Occurence|Occurrance|Ocurrence|Occurrence has double c, double r and the ending -ence.
    Which word is spelt incorrectly?|Recieve|Believe|Achieve|Ceiling|The correct spelling is receive. The vowel pair after c here is ei.
    Which spelling correctly names a belief in your own ability?|Confidence|Confidance|Conffidence|Confidense|Confidence ends in -ence. The related adjective is confident.`);

  lesson('Idioms and fixed phrases',
    'An idiom has a meaning that belongs to the phrase as a whole. Picture the situation and the result, then choose the option that explains what happened in ordinary language.',
    '“Rina broke the ice by asking everyone about their favourite meal.”|The situation is a group of people beginning to talk.|Breaking the ice means making people feel more comfortable at the start of a meeting.',
    'Keep a short example sentence with each idiom. It is easier to recall a situation than a list of isolated words.',
    'Break the ice|Start conversation|Spill the beans|Reveal a secret|Hit the sack|Go to bed', `
    We visit that village once in a blue moon. What does the phrase mean?|Very rarely|Every evening|Twice a month|Only at night|Once in a blue moon describes an event that happens infrequently.
    He let the cat out of the bag about the surprise party. What did he do?|Revealed a secret|Bought a pet|Cancelled the party|Left early|The expression means disclosing something that was meant to stay secret.
    After several delays, the team decided to call it a day. What did the team decide?|Stop working for now|Change the date|Begin a new project|Make a phone call|To call it a day means to finish work or an activity for the time being.
    She hit the nail on the head when she identified the real cause. What does the idiom mean?|Was exactly right|Was careless|Worked very slowly|Missed the point|Naming the real cause shows that her judgement was accurate.
    They completed the two-minute task easily. It was a piece of cake. What does the expression mean?|Very easy|Very costly|Very tiring|Very uncertain|A piece of cake describes something requiring little effort.`);

  lesson('One-word substitution',
    'Replace a description with one precise word. Identify whether it names a person, a place, an action or a quality. Use familiar word parts, such as bio for life and graph for writing.',
    'Consider “a person who studies birds”. You need the name of a specialist.|Ornithology is the study of birds. The ending -ist often names someone who works in a field.|The specialist is an ornithologist.',
    'Check who is doing the action. A biography and an autobiography differ in who writes the life story.',
    'Field|Ornithology|Person|Ornithologist|Life written by self|Autobiography', `
    What is a person who can speak several languages called?|Polyglot|Monarch|Patriot|Optimist|Poly means many. A polyglot knows or uses several languages.
    Choose one word for a life story written by the person whose life it describes.|Autobiography|Bibliography|Obituary|Anthology|Auto means self, bio means life and graph relates to writing.
    Which word describes handwriting that cannot be read?|Illegible|Ineligible|Invisible|Irrelevant|Illegible refers to writing that is difficult or impossible to read. Ineligible means unqualified.
    A place where birds are kept in an enclosure is called what?|Aviary|Apiary|Aquarium|Orchard|An aviary houses birds. An apiary is a place where bees are kept.
    Choose one word for a speech made without preparation.|Impromptu|Rehearsed|Recorded|Unanimous|An impromptu speech is delivered on the spot without advance preparation.`);

  lesson('Phrasal verbs and collocations',
    'A phrasal verb combines a verb with a small word such as up, off or after. The combination can have its own meaning. A collocation is a common pairing such as make a decision or heavy rain.',
    '“The organisers put off the match because of rain.”|Replace the phrase with postponed. The new sentence makes sense.|Compare “put out a fire”. Changing one small word changes the whole meaning.',
    'Learn each expression in a sentence. Check whether a pronoun goes in the middle, as in “turn it off”.',
    'Put off|Postpone|Put out|Extinguish|Look after|Care for|Look into|Investigate', `
    The police promised to look into the complaint. What does look into mean?|Investigate|Ignore|Withdraw|Announce|Looking into a complaint means examining the facts behind it.
    The match was called off because of a storm. Which word replaces called off?|Cancelled|Extended|Started|Recorded|Calling off an event means cancelling it.
    Which verb completes the usual expression “__ a decision”?|Make|Do|Put|Build|Make a decision is a standard English combination.
    The lights are still on. Please __.|turn them off|turn off them|off turn them|them turn off|With the separable phrasal verb turn off, an object pronoun belongs between turn and off.`);
  lesson = unit('eng', 'Correcting and transforming sentences');
  lesson('Spot the error',
    'Read the entire sentence once for meaning. Then check the main subject and verb, time markers, pronouns, articles and prepositions. Find the smallest section that must change. Some sentences are already correct.',
    'Examine “One of the girls / have won / the race.”|One is the singular subject. The plural girls is inside the of phrase.|The second part contains the error. Change have won to has won.',
    'Read the corrected sentence aloud in your head. The new form should agree with the rest of the sentence.',
    'Subject|One|Extra phrase|of the girls|Error|have won|Repair|has won', `
    Find the faulty part in “Each of the books / are marked / with a number.”|are marked|Each of the books|with a number|No error|Each takes a singular verb. Replace are marked with is marked.
    Spot the error in “She did not / attended / the meeting.”|attended|She did not|the meeting|No error|Did carries the past tense, so change attended to attend.
    Find the faulty part in “He is / good in / mathematics.”|good in|He is|mathematics|No error|The standard expression for ability is good at mathematics.
    Identify the error in “The players / have finished / their practice.”|No error|The players|have finished|their practice|The subject is plural, the verb agrees, and their correctly refers to the players.
    Spot the error in “My sister / has bought / a new furniture.”|a new furniture|My sister|has bought|No error|Furniture is uncountable. Say new furniture or a new piece of furniture.`);

  lesson('Fill in the blanks',
    'Identify what kind of word the blank needs. Look for nearby clues about time, number and meaning. If there are two blanks, check both parts of each option before choosing.',
    'Consider “The road was wet, __ the driver slowed down.”|The second action follows from the first. A connector showing a result fits.|Use so. The road was wet, so the driver slowed down.',
    'Words such as although, yet and however indicate a contrast. Because gives a reason and therefore gives a result.',
    'Cause|Wet road|Connector|so|Result|Driver slowed down', `
    The explanation was so __ that even beginners understood it.|clear|confusing|vague|obscure|The fact that beginners understood it points to clarity.
    He was tired, __ he finished the assignment.|yet|because|unless|provided|Finishing despite tiredness creates a contrast. Yet links the two clauses.
    The train had __ left when we reached the platform, so we had to wait for the next one.|already|never|tomorrow|still to|The missed train had departed earlier. Already fits the past perfect.
    The officer was both __ and __, checking every detail without delaying the queue.|careful, efficient|careless, slow|hasty, inattentive|rude, uncertain|Checking details indicates care. Avoiding delays shows efficiency.`);

  lesson('Sentence improvement',
    'Keep the writer’s intended meaning. Remove repeated ideas, fix incorrect comparisons and place describing phrases beside what they describe. Sometimes the original wording is already the best choice.',
    'Improve “Walking to school, a lost wallet was found by Tara.”|The opening phrase needs a person who was walking. The wallet cannot walk.|Make Tara the subject. “Walking to school, Tara found a lost wallet.”',
    'Expressions such as return back and repeat again often repeat an idea already present in the verb.',
    'Opening phrase|Walking to school|Who walked?|Tara|Action|found a wallet', `
    Choose the best replacement for “more better” in “This plan is more better than the old one.”|better|most better|much best|No improvement|Better is already the comparative of good. Extra more is unnecessary.
    Improve “He returned back to his village.”|He returned to his village.|He returned again back to his village.|He was return to his village.|He returning to his village.|Return already means go or come back. The shorter version is complete.
    Which sentence makes the correct comparison?|The roads of Town A are wider than those of Town B.|The roads of Town A are wider than Town B.|The roads of Town A is wider than Town B’s roads.|Town A’s roads are more wider than Town B’s roads.|Those refers to roads, so roads are compared with roads.
    Choose the clearest sentence.|After reading the report, Leela wrote a summary.|After reading the report, a summary was written by Leela.|Reading the report, the summary was ready.|After read the report, Leela wrote a summary.|Leela is the person who read the report. She belongs immediately after the opening phrase.`);

  lesson('Active and passive voice',
    'In the active voice, the subject does the action. In the passive voice, the receiver becomes the subject. Put a form of be in the original tense before the past participle. Add by and the doer when that information matters.',
    'Begin with “The mechanic repaired the car.” The object is the car.|Move the car to the front. Repaired is simple past, so choose was plus repaired.|The result is “The car was repaired by the mechanic.”',
    'Use the new subject to choose is or are, was or were. A verb without an object, such as arrive, normally has no passive form.',
    'Original object|the car|Past form of be|was|Participle|repaired|Doer|by the mechanic', `
    Choose the passive form of “The clerk checks the files.”|The files are checked by the clerk.|The files were checked by the clerk.|The clerk is checked by the files.|The files have checked the clerk.|The simple present becomes are checked because files is plural.
    Change “Maya wrote the letter” into the passive voice.|The letter was written by Maya.|The letter is written by Maya.|The letter was wrote by Maya.|Maya was written by the letter.|Simple past wrote changes to was written. The past participle is written.
    Choose the active form of “The prizes were distributed by the principal.”|The principal distributed the prizes.|The principal distributes the prizes.|The prizes distributed the principal.|The principal was distributing the prizes.|Were distributed is simple past passive. Restore the principal as subject and use distributed.
    Which sentence cannot normally be changed into the passive voice?|The guests arrived early.|The guests ate lunch.|The guests praised the host.|The guests opened the gifts.|Arrived has no direct object here. Early is an adverb.`);

  lesson('Passive voice across tenses',
    'Keep the helping verbs that carry time and meaning. Continuous forms use being plus the past participle. Perfect forms use been plus the past participle. A modal takes be plus the past participle.',
    'Start with “They are building a bridge.” The action is in progress.|A bridge is singular. Change are building to is being built.|Write “A bridge is being built.” The unspecified doer can be left out.',
    'Read the time twice. Has been completed describes a completed event, while is being completed describes one still under way.',
    'In progress|is being built|Completed|has been built|Future|will be built|Required|must be built', `
    Choose the passive voice of “The workers are painting the wall.”|The wall is being painted by the workers.|The wall is painted by the workers.|The wall has been painted by the workers.|The wall was being painted by the workers.|The present continuous becomes is being painted for the singular wall.
    Change “Ravi has submitted the forms” into passive voice.|The forms have been submitted by Ravi.|The forms has been submitted by Ravi.|The forms are being submitted by Ravi.|The forms were submitted by Ravi.|Keep the present perfect. Plural forms needs have been plus submitted.
    Choose the passive equivalent of “You must follow the rules.”|The rules must be followed by you.|The rules must followed by you.|The rules must have followed you.|The rules are following you.|Use modal plus be plus past participle, giving must be followed.
    Change “The team will announce the result tomorrow” to passive voice.|The result will be announced by the team tomorrow.|The result was announced by the team tomorrow.|The result will announce the team tomorrow.|The team will be announced by the result tomorrow.|The future passive is will be announced. The time reference remains tomorrow.`);

  lesson('Direct and indirect statements',
    'Direct speech quotes the original words. Indirect speech reports their meaning. When reporting later after a past verb such as said, pronouns and time words often change and the tense commonly shifts one step back.',
    'On Monday, Pia said, “I am busy today.” You report this on Friday.|Change I to she, am to was and today to that day.|Write “Pia said that she was busy that day.”',
    'Said can stand alone. Told usually needs an object, as in told me. A universal fact can stay in the present tense.',
    'Speaker|Pia|I|she|am|was|today|that day', `
    Report this later with the usual tense shift. Riya said, “I am tired.”|Riya said that she was tired.|Riya told that she was tired.|Riya said that I was tired.|Riya said that she tired.|The speaker becomes she and am shifts to was. Told would need an object.
    Report this a week later. Amit said, “I will leave tomorrow.”|Amit said that he would leave the next day.|Amit said that he will leave yesterday.|Amit told that I would leave tomorrow.|Amit said that he left the previous day.|Will shifts to would, I refers to Amit and tomorrow becomes the next day.
    Choose the direct statement matching “Sara told me that she had finished her work” if the original used the present perfect.|Sara said to me, “I have finished my work.”|Sara said to me, “I finish my work.”|Sara said to me, “You have finished my work.”|Sara said to me, “I will finish my work.”|The original speaker uses I and my. The present perfect have finished can shift to had finished.
    A teacher said, “The Earth revolves around the Sun.” Which report preserves it as a continuing scientific fact?|The teacher said that the Earth revolves around the Sun.|The teacher told that the Earth revolves around the Sun.|The teacher said that the Earth revolve around the Sun.|The teacher said that the Sun revolves around the Earth.|A continuing fact can remain in the simple present. Earth is singular and takes revolves.`);

  lesson('Reported questions, requests and commands',
    'Use asked plus if or whether for yes-or-no questions. Keep the original question word for other questions. Use statement word order in the report. A request or command usually becomes an object followed by a to-infinitive.',
    'The guard asked me, “Where are you going?”|Keep where. You now refers to me, so the new subject is I.|Use statement order and shift the tense. “The guard asked me where I was going.”',
    'For a negative instruction, use not to plus the verb. “Do not run” becomes “told us not to run”.',
    'Yes or no|asked if|Information|asked where|Request|asked me to|Negative order|told me not to', `
    She asked me, “Do you know the answer?” Choose the usual indirect form with tense shift.|She asked me if I knew the answer.|She asked me do I know the answer.|She asked me that I know the answer.|She asked me if did I know the answer.|Use if for a yes-or-no question, remove do and put the subject before knew.
    Raj asked me, “Where do you live?” Choose the standard indirect form with backshift.|Raj asked me where I lived.|Raj asked me where did I live.|Raj asked me where do I live.|Raj said me where I lived.|Keep where and use ordinary statement order. Live shifts to lived.
    The guide said to us, “Do not touch the paintings.” Which report preserves the instruction?|The guide told us not to touch the paintings.|The guide told us to touch the paintings.|The guide asked whether we touched the paintings.|The guide said us not touch the paintings.|A negative command becomes told plus object plus not to and the base verb.
    Meena said to Ali, “Please close the door.” Choose the best indirect form.|Meena asked Ali to close the door.|Meena asked Ali if the door was closed.|Meena said Ali close the door.|Meena told Ali that she had closed the door.|Please signals a request. Report it with asked Ali to close.`);
  lesson = unit('eng', 'Ordering and reading passages');
  lesson('Shuffling sentence parts',
    'Look for a subject and a verb that belong together. Join fixed phrases, attach a describing clause to the noun it describes and put the remaining pieces into a complete sentence. Read every proposed order for meaning.',
    'Arrange P “the prize”, Q “won”, R “the youngest runner” and S “yesterday”.|The runner is the person acting. Join R and Q, followed by P, the thing won.|The time word closes the sentence. R Q P S gives “The youngest runner won the prize yesterday.”',
    'When the question fixes the beginning or the ending, use it to eliminate impossible orders first.',
    'R|The youngest runner|Q|won|P|the prize|S|yesterday.', `
    Arrange P “a new bridge”, Q “the engineers”, R “built”, S “across the river” into the natural subject-first sentence.|Q R P S|Q P R S|P R Q S|R S P Q|The engineers did the building. The object is a new bridge, followed by its location.
    Start with P “Although it was late,” and arrange Q “her notes”, R “Nina”, S “finished revising”.|P R S Q|P Q S R|P S Q R|P R Q S|The opening clause leads into the subject Nina, the verb phrase finished revising and the object her notes.
    Arrange P “to catch”, Q “we left”, R “the early bus”, S “home before dawn”. Begin with Q.|Q S P R|Q R P S|Q P S R|Q S R P|We left home before dawn states the action. To catch the early bus gives the reason.
    Complete “The book …” with P “that you lent me”, Q “was”, R “extremely”, S “useful”.|P Q R S|Q P S R|P R Q S|R P S Q|The relative clause describes book. It is followed by was and then the phrase extremely useful.`);

  lesson('Paragraph ordering',
    'An opening sentence often introduces a person, problem or place. Pronouns and phrases such as this change need something earlier to refer to. Link causes to effects and put events in time order.',
    'P says “She planted it in a pot.” Q says “Rupa found a seed.” R says “A shoot appeared a week later.”|Q introduces Rupa and the seed. Both she and it in P now have a clear meaning.|The shoot can appear after planting. The order is Q P R.',
    'Build a pair that must stay together, then check where that pair fits in the full paragraph.',
    'Introduce|Rupa finds a seed|Refer back|She plants it|Outcome|A shoot appears', `
    Order the events. P “He boarded it.” Q “Kiran reached the stop.” R “His bus arrived soon afterwards.” S “He took the last empty seat.”|Q R P S|P Q R S|Q P S R|R S Q P|Kiran reaches the stop before his bus arrives. He must board it before taking a seat.
    Find the coherent order. P “This shortage damaged the crops.” Q “The village received little rain.” R “As a result, the harvest was poor.”|Q P R|P R Q|R P Q|P Q R|Little rain creates the shortage. Crop damage then explains the poor harvest.
    Put these instructions in order. P “Finally, serve the tea.” Q “First, boil the water.” R “Then add the tea leaves.” S “After two minutes, strain the tea.”|Q R S P|R Q S P|Q S P R|P R S Q|Follow the sequence markers first, then, after two minutes and finally.
    Arrange the paragraph. P “The repairs took two weeks.” Q “The library roof began to leak.” R “Workers were hired to repair it.” S “The library reopened once they finished.”|Q R P S|P R Q S|Q S R P|R Q S P|The leaking roof explains the repair job. The workers and their task must be introduced before the timing and reopening.`);

  lesson('Cloze passages',
    'A cloze passage has several missing words. Read it once to understand the whole story. Fill the easiest gaps first. Then use links between sentences, the tense of the passage and common word combinations to solve the rest.',
    'Read “Asha missed the bus. __, she reached work on time because a friend gave her a lift.”|The first sentence suggests she might be late, but the second says the opposite.|However signals this contrast. Read both sentences together again to confirm it fits.',
    'A word may be grammatical in its own sentence and still clash with the meaning of the passage.',
    'Problem|Missed bus|Expectation|Late|Connector|However|Outcome|On time', `
    Fill gap 1. “A small library (1) __ last June. It began (2) __ only fifty books. Volunteers collected more, (3) __ the shelves soon filled up. Now children visit it (4) __ day.”|opened|opens|opening|has open|Last June is a completed past time. Opened also matches began in the next sentence.
    Fill gap 2. “A small library opened last June. It began (2) __ only fifty books. Volunteers collected more, so the shelves soon filled up. Now children visit it every day.”|with|under|between|among|Began with describes the resources available at the start.
    Fill gap 3. “A small library opened last June. It began with only fifty books. Volunteers collected more, (3) __ the shelves soon filled up. Now children visit it every day.”|so|although|unless|whereas|The full shelves are a result of collecting more books. So marks that result.
    Fill gap 4. “A small library opened last June. It began with only fifty books. Volunteers collected more, so the shelves soon filled up. Now children visit it (4) __ day.”|every|many|all the several|each of|Every takes the singular noun day and describes a repeated visit.`);

  const story = 'When the rain started, Nila pulled the books away from the window. One was already wet. She slipped sheets of clean paper between its pages and took it to the librarian. “I should have shut the window,” she admitted. The librarian handed her a dry cloth and asked her to help check the other shelves. By closing time they had saved every book.';
  const report = 'A government update on India’s PM Surya Ghar programme said that by 22 December 2026, over 75 lakh households had benefited from rooftop solar. The programme had brought about 22 gigawatts of generating capacity into operation. The first figure counts households reached. The second describes how much power the systems can produce under specified conditions. Neither figure tells us how much electricity a particular family used that month.';
  const editorial = 'India’s PM E-DRIVE scheme supports electric buses as well as charging infrastructure. Buying buses is a useful first step, but commuters gain little from a vehicle that spends the morning waiting for a charger. Cities should plan depot capacity alongside new routes. They should also publish the proportion of scheduled trips that run on time. A reliable timetable would tell passengers more than a photograph of a new fleet.';
  const read = (passage, rows) => rows.trim().split(/\r?\n/).map(row => passage + ' ' + row.trim()).join('\n');

  lesson('Story comprehension',
    'Read once for the situation and once for the evidence. Track who does what, what changes and why. A direct answer can be found in a sentence. An inference connects a detail to the most reasonable conclusion.',
    'Read this short story. “Imran kept the spare umbrella near the door. When his neighbour arrived soaked, he handed it to her.”|In “handed it to her”, it refers to the umbrella. Her refers to the neighbour.|Giving up a useful item suggests kindness. The passage gives no evidence about the cost of the umbrella.',
    'For a title question, choose an option that fits the main event and its outcome, even if another option mentions a true detail.',
    'Who|Imran|Object|Umbrella|Action|Offers it|Inference|Kindness', read(story, `
    What did Nila do first when the rain started?|Moved the books away from the window|Called the librarian|Closed the library|Dried the floor|The opening sentence gives her first response. The visit to the librarian came later.
    Why did Nila most likely put clean paper between the pages?|To absorb moisture|To decorate the book|To mark her favourite story|To hide a note|The book was wet. Putting paper between its pages is best explained by the need to remove moisture.
    Which quality does Nila show by admitting that she should have shut the window?|Honesty|Jealousy|Indifference|Impatience|She acknowledges her own mistake to the librarian instead of concealing it.
    Which title best captures the main event?|Saving the Library Books|A New Library Opens|The Missing Librarian|How to Write a Story|The story centres on the danger to the books and the joint effort to save them.`));

  lesson('Reading a news report',
    'A report communicates facts and often includes dates, amounts and units. Identify what each figure measures before drawing a conclusion. Keep the date attached to the figure and distinguish a result already achieved from a target.',
    'Suppose a report says a town installed 500 lamps in June and plans 200 more in July.|The achieved total stated is 500. The additional 200 are a plan.|A total of 700 would require the July installation to be completed. The report does not yet establish that.',
    'In the practice report, the household and power figures come from the Press Information Bureau’s December 2026 update on PM Surya Ghar. All answers follow from the passage.',
    'Reported result|500 lamps|Planned|200 more|Confirmed|500|If completed|700', read(report, `
    Which figure describes how many households benefited?|Over 75 lakh|About 22 lakh|22 gigawatts|75 gigawatts|The first sentence explicitly connects over 75 lakh with households.
    What does “capacity” refer to here?|The power the systems can produce|The number of households in India|The amount one family consumed|The cost of a rooftop system|The passage defines capacity in terms of possible power output under specified conditions.
    Which conclusion is supported by the report?|Household reach and generating capacity measure different things.|All beneficiaries used equal amounts of electricity.|Every household received a zero bill.|Each installation produced 22 gigawatts.|The report carefully separates a count of homes from a measure of power and gives no individual usage data.
    Which additional information would answer how much electricity one family used that month?|That household’s monthly consumption record|The national beneficiary count|The exact publication date|The number of registered vendors|A household-level consumption record supplies the specific measure missing from the national figures.`));

  lesson('Understanding an editorial',
    'An editorial argues for a point of view. Identify the claim, the supporting reason and the proposed action. Words like should often point to a recommendation. Tone describes the writer’s attitude, such as cautious, approving or critical.',
    'Read “New parks are welcome, but they need paths that wheelchair users can navigate.”|Welcome shows approval. But introduces a concern about access.|The writer supports new parks and calls for better access. A balanced conclusion keeps both parts.',
    'The practice editorial uses the PM E-DRIVE programme described in a 2026 Press Information Bureau factsheet. The recommendations are the practice writer’s opinions.',
    'Position|Supports parks|Concern|Access|Action|Better paths|Tone|Constructive', read(editorial, `
    What is the writer’s central argument?|Bus purchases need planning and reliable service to help passengers.|Electric buses should be removed.|Photographs are the best way to assess a service.|All existing routes should close.|The argument supports buying buses but adds conditions that make the service useful.
    Why does the writer mention a bus waiting for a charger?|To show how inadequate charging can disrupt service|To argue that chargers are unnecessary|To calculate ticket prices|To claim every electric bus is late|The example illustrates a practical problem that depot planning could prevent.
    Which sentence expresses a recommendation rather than a description of the scheme?|Cities should plan depot capacity alongside new routes.|The scheme supports electric buses.|The scheme supports charging infrastructure.|The scheme is called PM E-DRIVE.|Should introduces a proposal for what cities ought to do.
    Which phrase best describes the tone of the passage?|Practical and constructive|Entirely dismissive|Angry and insulting|Unreservedly celebratory|The writer recognises progress, identifies a problem and suggests workable improvements.`));
})();
