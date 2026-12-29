// Additional guided examples for each reasoning and English lesson.
coach("logic1",
  "A relationship needs a direction",
  "Imagine a family album with a picture of a baker beside a loaf. “Bread has something to do with baking” sounds sensible but gives you little to test. “The baker makes the loaf” gives each picture a precise job. Say the relationship out loud with a verb between the words.",
  "Most exam pairs connect a person to a workplace, a material to a product, a worker to a tool, or a whole to one part. The same noun can appear in several pairs. A tailor uses scissors, works in a shop and makes a shirt. The first pair tells you which role matters.",
  "Cotton goes with yarn. Which goes with wheat among field, bread, farmer and flour? Look for the product of the first processing stage listed.",
  [
  "Ask what happens to cotton. It is spun into yarn, so you need a product made from the raw material.",
  "A field is where wheat grows. A farmer grows it. Cross both out because they answer different questions.",
  "Grinding wheat produces flour. Baking flour into bread takes another stage. The extra condition makes flour the answer."
],
  "Bread also comes from wheat. If you stopped at “made from”, you would miss the clue that asks for the earlier product.",
  "If leather goes with shoes, what goes with clay among pot, wheel and potter?",
  "Pot. Clay is turned into a pot. A wheel helps make it and a potter does the work.");

coach("logic2",
  "Find the operation that survives a second test",
  "A number analogy works like a machine with two labelled slots. An input goes into one slot and its matching result comes out of the other. Use the same instructions each time. For symbols, the machine could move a position, exchange two signs or change which ones are filled.",
  "When the input rises a little and the output rises much more, compare the changes. If an input rise of 2 always adds 10 to the output, each extra input unit adds 5. This gives the multiplier in a rule that multiplies and then adds or subtracts a fixed amount.",
  "A machine multiplies, then subtracts a constant. It changes 6 into 26 and 9 into 41. What does it do to 12?",
  [
  "The inputs differ by 9 − 6 = 3. The outputs differ by 41 − 26 = 15. Divide 15 by 3 to get the multiplier 5.",
  "Six times 5 gives 30. To produce 26, subtract 4. Test with 9. You get 45 − 4 = 41.",
  "Twelve times 5 is 60. Take away 4 and the result is 56."
],
  "Adding 20 works perfectly on 6. Trying it on 9 gives 29, which reveals that the gap changes.",
  "If ▲◆● becomes ◆▲● and □○★ becomes ○□★, where does the star go in ★▲□?",
  "The first two places exchange. The last stays put. The result is ▲★□, with the star in the middle.");

coach("logic3",
  "Give three items the same reason",
  "Imagine sorting lost property into trays. A pair of gloves, a scarf and a cap all fit the winter clothing tray. An umbrella belongs elsewhere. A useful classification rule is a short description that includes every item in one group. The exception fails exactly that test.",
  "For numbers, try divisibility, repeated digits, square numbers or the sum of the digits. A number is divisible by 3 if its digits add to a multiple of 3. This works because each ten or hundred leaves a remainder of one when divided by three.",
  "Which number differs in divisibility by 3 among 123, 234, 345 and 457?",
  [
  "For 123, add 1 + 2 + 3 to get 6. For 234 the sum is 9. Both are multiples of 3.",
  "The third sum is 3 + 4 + 5 = 12. That is another multiple of 3, so the first three share one property.",
  "For 457 the sum is 16. Fifteen divides evenly by 3 but 16 leaves one over. Choose 457."
],
  "Picking 234 because it is even answers a different question. The words “divisibility by 3” decide which property matters.",
  "Which of violin, flute, guitar and sitar differs by how the player produces sound?",
  "Flute. A player sets air vibrating inside it. The other three instruments make sound through vibrating strings.");

coach("logic4",
  "What if the jumps are growing too?",
  "Think of footsteps along a road. The numbers in a series are the places you reach. Subtracting a place from the next place measures a step. A negative step means you have moved backwards. Sometimes the steps form a simpler series than the original numbers.",
  "If the steps themselves keep multiplying by the same number, repeat that multiplication to predict the next step. Then put the step back into the original series. When a missing term is in the middle, the next supplied number lets you check the result.",
  "Fill the gap in 7, 10, 16, 28, __, 100.",
  [
  "Look at the known steps at the start. Ten minus seven is 3. Sixteen minus ten is 6. Twenty-eight minus sixteen is 12.",
  "Each step doubles. Doubling 12 gives a step of 24. Starting at 28 and moving 24 places takes you to 52.",
  "Double the step again to get 48. The check is 52 + 48 = 100, exactly the supplied final number. The missing term is 52."
],
  "Choosing 24 puts a distance into a space meant for a position. A growing positive series should also give you a number above 28.",
  "Which number follows 96, 90, 78, 60, 36 if the amount subtracted grows by 6 each time?",
  "The drops are 6, 12, 18 and 24. The next drop is 30. Subtract 30 from 36 to get 6.");

coach("logic5",
  "Counting past Z and back around",
  "Picture the alphabet printed around the edge of a clock. Z sits beside A. If you move forward one step from Y, you land on Z. One more step lands on A. For long jumps, number the letters and subtract 26 when your answer is greater than 26.",
  "For a pair of letters, watch the first position across the entire row before studying the second. Each position may follow a separate rule. A backwards move that lands at zero takes you to position 26. Keep adding 26 to negative positions until they fall between 1 and 26.",
  "Continue the pairs VJ, YH, BF, ED, __.",
  [
  "Read the first letters V, Y, B and E. Their numbers are 22, 25, 2 and 5. Adding 3 to 25 gives 28, which wraps to 2.",
  "The next first letter has position 5 + 3 = 8. Counting A as 1 gives H.",
  "The second letters are J, H, F and D. They move backwards two places each time. D goes to B, so the next pair is HB."
],
  "Counting V itself as the first step produces X. Starting on V, the three new places visited are W, X and Y.",
  "Which letter is four places before B when the alphabet wraps around?",
  "Move back through A, Z, Y and X. The fourth new place is X. In numbers, 2 − 4 + 26 = 24.");

coach("logic6",
  "The base decides what a percentage means",
  "A percentage describes an amount out of every hundred. Saying “rent rose by ₹500” tells you how many extra rupees you pay. To judge the size of that rise, compare it with the earlier rent. The number you use for the comparison is called the base.",
  "A fall and the recovery after it usually use different bases. Imagine losing half of a box of ten pencils. Five remain. Replacing those five doubles what you have now, even though you lost only half of what you had before.",
  "A reading room has 250 members. Membership falls to 200 and later returns to 250. Find both percentage changes.",
  [
  "The loss is 250 − 200 = 50 members. Out of the original 250 this is 50 ÷ 250 = 1/5, or 20%.",
  "The recovery starts from 200. The gain of 50 is now 50 ÷ 200 = 1/4 of that smaller group.",
  "One quarter of 100 is 25. Membership fell by 20% and then rose by 25%. The final count confirms the recovery."
],
  "Using 250 for both calculations hides the change in the starting point. Ask “compared with which month?” before each division.",
  "A shop cuts a ₹600 price to ₹450. What percentage rise on the sale price restores ₹600?",
  "The gap is ₹150. Divide by ₹450 to get one third. The price must rise by 33⅓% of the reduced price.");

coach("logic7",
  "Cross off one copy at a time",
  "Imagine cutting the letters of a word into separate paper slips. Once you put a slip into a new word it has left the pile. You can rearrange the slips as much as you like unless the question says to preserve their original order.",
  "When the source word is long, check the rarest or most repeated letters first. If a candidate needs three copies of a letter and you have only two, the rest of the letters no longer matter. Start with a fresh pile for each alternative.",
  "Which can you build separately from COMMITTEE, EMIT, COMET or MEET?",
  [
  "Write the stock as C once, O once, M twice, I once, T twice and E twice. Count nine slips to check the list.",
  "EMIT takes one of each of its letters. Restore those slips. COMET also takes only one of each required letter.",
  "MEET needs two Es, which the stock includes, plus M and T. All three words can be made separately."
],
  "Pooling the three choices would require several extra slips. Only do that if the question says to build all words together.",
  "Which comes first in dictionary order, commit, committee or comment?",
  "The common beginning is comm. The next letter of comment is e, which precedes i in the other two. The order is comment, commit, committee because commit ends before its longer extension.");

coach("logic8",
  "Undo a code in reverse order",
  "Putting on socks and then shoes is easy to reverse. First remove the shoes, then the socks. A code made with two operations works the same way. Undo the last operation first, especially when each position has its own rule.",
  "Separate two kinds of changes. A move changes where a letter sits. A shift changes the letter itself. If odd positions have one shift and even positions have another, decide which positions the instructions refer to before applying either change.",
  "To code a four-letter word, shift positions 1 and 3 forward once, leave the others alone and reverse the result. Decode ETAD.",
  [
  "Reversal came last, so read ETAD from the end back to the beginning. This gives DATE, the word just after the shifts.",
  "Positions 1 and 3 are D and T. Move them back one place to C and S. Keep the A and E as they are.",
  "The original is CASE. We can check the result by reversing our work. Shifting gives DATE again and reversing restores ETAD."
],
  "Moving E and A backwards first targets the wrong positions because the reversal has exchanged odd and even slots.",
  "Using the same rule, what is the code for MIND?",
  "Shift M to N and N to O, keeping I and D. Reverse NIOD to get DOIN.");

coach("logic9",
  "Use a shared word to unlock the others",
  "Suppose a friend labels objects in a language you do not know. If “big cup” and “big plate” share only one word, the single label that appears in both messages must stand for big. This works when each word always has one distinct code.",
  "The order of codes can change. Treat each message as a bag of labels until the instructions tell you order matters. Each time you identify one label, cross it out in every message. A message left with one word and one label gives you another match.",
  "“Fresh green peas” becomes “lo nu vi”. “Fresh ripe mango” becomes “sa re nu”. “Green mango” becomes “vi sa”. Find the code for ripe peas.",
  [
  "The first two messages share fresh. Their only common code is nu. Mark fresh as nu on both lines.",
  "Compare the last message with the first. Green is the only common word, so green is vi. That leaves sa for mango.",
  "In the second message only ripe and re remain. In the first, peas matches lo. The codes needed are re and lo, in either order."
],
  "Assuming the first code means the first word assigns fresh to both lo and sa. That contradiction reveals the mistake.",
  "If “tall trees” means “ma fi” and “old trees” means “ki fi”, which code means tall?",
  "Trees is shared, so it matches fi. Remove fi from the first pair and ma must mean tall.");

coach("logic10",
  "Read an identity code in sections",
  "A roll number works like a locker label. The first letters can give the centre, the next symbol the batch and the digits the candidate. A correct centre alone cannot qualify a candidate whose batch or number falls outside the rule.",
  "A range includes its end values when the question says “inclusive”. Convert the digit section to a number for a range check, but keep the original string for checking length. For example, 008 and 8 have equal value and different lengths.",
  "A desk accepts only codes beginning Hj, then exactly four digits from 0075 through 0120 inclusive. Which fit among Hj0075, HJ0081, Hj120 and Hj0119?",
  [
  "Check the opening letters first. HJ0081 uses a capital J, so remove it. The other three begin with the required capital H and lowercase j.",
  "Count the digits. Hj120 has only three. The numerical value is in range, but the label is incomplete.",
  "The remaining values are 75 and 119. Both are allowed, including the lower end. Accept Hj0075 and Hj0119."
],
  "Changing Hj120 to Hj0120 silently repairs the printed option. The question asks you to inspect what is actually shown.",
  "A batch accepts the pattern two capitals, two digits and one lowercase letter. Does BC03a pass?",
  "Yes. B and C are capitals, 0 and 3 occupy two digit positions and a is lowercase.");

coach("logic11",
  "Trace the row before the column",
  "A grid address works like a cinema ticket. First find the row of seats. Then walk along that row to the numbered seat. A row runs sideways and a column runs up and down. The intersection is the one place where those two meet.",
  "Grid labels can start at any number. Read the printed labels, even if they skip numbers. In a code such as 74, a 7 might name the second printed row. Moving down seven rows would then take you outside the grid.",
  "Rows 5 and 7 contain M A P and S U N. Columns are labelled 2, 4 and 6 from left to right. What word do codes 72, 74 and 76 spell when the row comes first?",
  [
  "All codes start with 7. Stay on the lower row, which reads S U N.",
  "The column labels are 2, 4 and 6. Column 2 is the first position, so 72 gives S. Column 4 gives U.",
  "Column 6 is the final position, so 76 gives N. Reading the decoded letters in the supplied order spells SUN."
],
  "Taking column 2 as the second position would give U for 72. Use the heading above each cell instead of counting cells.",
  "Which three codes in the same grid spell MAN?",
  "M and A are on row 5 under columns 2 and 4. N is on row 7 under 6. The answer is 52, 54, 76.");

coach("logic12",
  "Match the whole record",
  "Imagine two passengers with the same surname travelling on different days. Seeing the right surname in one row and the right date in another cannot identify the ticket. A match needs all the required details to belong to one record.",
  "First decide whether the instruction means “same information” or “exact copy”. A written month and its number can describe the same day. They look different when the task requires character-for-character copying. Read day and month labels before converting dates.",
  "Record A is 06/11/2026, Lucknow, Hall 4. B is 11/06/2026, Lucknow, Hall 6. C is 06/11/2026, Kanpur, Hall 6. Dates use day/month/year. Which record gives Lucknow on 11 June?",
  [
  "June is month 06. In the stated order, 11 June becomes 11/06. Only record B begins that way.",
  "Check the city in that same record. B gives Lucknow. The other Lucknow entry is for 6 November.",
  "Report B, Hall 6. Hall 6 also appears in C, but a hall number alone cannot identify the city or date."
],
  "Remembering “six and eleven” without their positions merges two different days. Say the month name as soon as you read the date.",
  "For an exact-copy task, does “Flat 5-B, Road 09” match “Flat 5B, Road 09”?",
  "No. The hyphen after 5 is absent in the copy. Both could describe the same home, but the printed strings differ.");

coach("logic13",
  "Remember landmarks in a pattern",
  "Try remembering a friend’s phone number one digit at a time. Now say it in groups. Most people find it easier to hold a few short groups in mind. The same idea works for figures if you choose features that make each group easy to recognise.",
  "A useful landmark is something unusual, such as the only solid shape in a line of outlines. Record its position and its two neighbours. Then use that information to reconstruct part of the line without memorising every symbol separately.",
  "Look at □ △ ○ ◆ △ ○ □. Cover the line with your hand. Which two shapes touch the solid diamond, in left-to-right order?",
  [
  "Notice the two matching squares at the ends. The diamond sits at the centre, with three symbols on either side.",
  "Between the left square and diamond comes a triangle followed by a circle. On the other side, the same pair repeats.",
  "The circle ends the left pair and the triangle begins the right pair. The immediate neighbours are ○ and △, in that order."
],
  "The matching ends suggest a mirror image. Check the inner pairs before trusting that impression. Both pairs actually run in the same direction.",
  "Study 4B 7G 4D 7K. How many characters changed between the first and third groups, and which ones?",
  "Only one character changed. The digit stayed 4 and the letter went from B to D.");

coach("logic14",
  "Decode the signs before doing any sums",
  "A symbol can be an instruction. In everyday arithmetic the plus sign tells you to add. A puzzle might temporarily give it a different job. Rewrite the entire expression using the meanings supplied in that question. That creates an ordinary calculation you already know how to solve.",
  "Brackets come first. Multiplication and division have equal priority, so do them in reading order. Addition and subtraction also share a priority and run from left to right. This matters whenever an expression contains two operations at the same level.",
  "Suppose P means subtract, Q means multiply and R means divide. Evaluate 48 R 4 Q 2 P 5.",
  [
  "Replace every letter before calculating. You should have 48 ÷ 4 × 2 − 5. Nothing in the instructions adds brackets.",
  "Division and multiplication share priority. Starting from the left, 48 ÷ 4 gives 12. Then 12 × 2 gives 24.",
  "Now subtract 5. The final answer is 19. The two high-priority operations are complete before the subtraction begins."
],
  "Multiplying 4 by 2 first turns the expression into 48 ÷ 8 − 5. That would need brackets around 4 × 2 in the original calculation.",
  "Using the same code, what is (18 P 6) R 3 Q 4?",
  "Resolve the bracket first to obtain 12. Divide by 3 to get 4 and multiply by 4 to get 16.");

coach("logic15",
  "Separate changes that happen together",
  "Think of three counters in a row. You can move the counters without changing their colours. You can also colour them while leaving them in place. A figure analogy may do both. Give each shape a name so that you can follow it through the changes.",
  "Compare matching shapes across the two pictures. Where did the circle go? Did its fill change? Repeat for the other shapes. If every shape moves in the same way, one position rule handles the whole row. Check colour separately after the positions are settled.",
  "In the example, ○■△ changes to ▲●□. The last shape moves to the front and every fill switches. Apply the same actions to ◆□●.",
  [
  "Move the circle from the end to the front. The diamond and square retain their relative order, giving ●◆□.",
  "Reverse each fill. The solid circle becomes a hollow circle. The solid diamond becomes a hollow diamond.",
  "The hollow square becomes a filled square. Reading all three transformed shapes gives ○◇■."
],
  "Switching the two ends would put the square in the middle. In the example, the middle shape moved to the end, so a simple end swap fails.",
  "What happens to △●◇ under the same position and fill rules?",
  "Move ◇ to the front to get ◇△●. Switch the fill of each shape to get ◆▲○.");

coach("logic16",
  "When two patterns repeat at different speeds",
  "A repeating sequence is like a timetable that starts again after a fixed number of stops. Its period is the number of steps in one complete repeat. A shape might repeat every three frames while its colour repeats every two. You can solve each cycle independently.",
  "For a distant position, divide the position number by the cycle length. A remainder of 1 means the first item of a cycle. A remainder of 2 means the second. Remainder zero means the last item, because the position finishes a whole cycle.",
  "A row reads ○, ■, △, ●, □, ▲ and repeats. Which symbol occupies position 17?",
  [
  "Ignore colour. The shapes are circle, square, triangle, then the same three again. Seventeen divided by 3 gives five complete groups with two places left.",
  "The second shape of the next group is a square. Now inspect the fill. Odd positions are hollow and even positions are solid.",
  "Position 17 is odd, so the square is hollow. The answer is □. You can check by dropping two complete blocks of six and reading item five."
],
  "Remainder 2 identifies the second shape, not necessarily the exact second symbol. Its fill depends on the separate two-step pattern.",
  "Which symbol in the same row occupies position 24?",
  "Twenty-four completes eight groups of three, so it ends on a triangle. It is even, so the triangle is filled, ▲.");

coach("logic17",
  "Which side of the line changes?",
  "Hold a book upright beside a mirror. The top edge still appears at the top. A mark near the mirror stays near the mirror in the reflection. To locate any reflected point, travel straight towards the mirror line and continue the same distance beyond it.",
  "A vertical line changes the horizontal position only. A horizontal line changes the vertical position only. When both reflections happen one after the other, both coordinates change. Measure both distances from the grid centre.",
  "A dot is two squares right and three squares above the centre of a grid. Reflect it first across the vertical centre line, then across the horizontal centre line. Where does it finish?",
  [
  "For the vertical mirror, move the dot two squares to the left of the centre line. Keep its height three squares above the centre.",
  "For the horizontal mirror, preserve the new left position. Change three squares above to three squares below.",
  "The final dot is two squares left and three squares below the centre. A half turn around the centre would take it to the same place."
],
  "Moving both coordinates in the first reflection uses up both changes at once. Leave the distance parallel to the mirror unchanged.",
  "A triangle points down and right. Where does its tip point after a water reflection?",
  "Up and right. A horizontal reflection swaps up and down while preserving the rightward direction.");

coach("logic18",
  "Unfold a punch using distances",
  "Folding puts several pieces of paper directly on top of one another. A pin pierces every layer. When you open a flap, the mark on that flap travels to a point equally far from the crease on its other side.",
  "For a fold at position 6, a point at 8 is two units beyond the crease. The matching point lies two units before it at 4. Handle vertical and horizontal folds separately.",
  "A sheet is 12 cm wide and 8 cm high. Fold the left half rightwards, then the bottom half upwards. A hole lands 10 cm from the original left edge and 5 cm from the bottom. Locate every hole.",
  [
  "The horizontal crease is at height 4. The hole is 1 cm above it, so opening that fold puts a second hole at height 3.",
  "The vertical crease is at width 6. Both holes are at width 10, which is 4 cm to its right.",
  "Opening the remaining fold creates partners at width 2. There are holes at heights 3 and 5 at both widths 2 and 10."
],
  "Using the full sheet height as the crease reflects the point outside the paper. Mark the halfway lines first.",
  "A strip is folded at the 9 cm mark. A punch appears at 13 cm. Where is its partner?",
  "The punch is 4 cm beyond the fold. Subtract 4 from 9 to place the partner at 5 cm.");

coach("logic19",
  "What each part of a cube touches",
  "Imagine painting the outside of a large block before cutting it into equal cubes. A piece gets paint only where it touched the outer skin. A corner touches three outer faces. Along an edge, away from a corner, a piece touches two. In the middle of a face, it touches one.",
  "To count pieces with exactly one painted face, picture one face as a square of tiles. Remove its entire border because those tiles meet other faces. Count the smaller square that remains and repeat for the six sides.",
  "A fully painted cube is cut into six pieces along each edge, making 216 equal cubes. How many have exactly one painted face?",
  [
  "Each face starts with six rows and six columns. Removing the top and bottom rows leaves four rows.",
  "Remove the left and right columns too. You now have a central square of 4 × 4 = 16 pieces on one face.",
  "There are six faces with separate interiors. Multiply 16 by 6 to get 96 small cubes with exactly one painted face."
],
  "Multiplying the original 36 tiles by six counts the same edge pieces on adjoining sides and includes corners that have three painted faces.",
  "A painted cube is cut into two equal pieces along every edge. How many of the eight pieces have exactly one painted face?",
  "Zero. Every piece sits at a corner. Every piece touches three painted faces.");

coach("logic20",
  "Count rectangles by choosing their boundaries",
  "Any rectangle drawn along a grid needs a left side, a right side, a top and a bottom. Once those four lines are chosen, the rectangle is fixed. Counting pairs of lines helps you include shapes that stretch across several small boxes.",
  "A row of three boxes has four vertical boundary lines. The first line can pair with any of the three lines to its right. The second has two choices and the third has one. That makes 3 + 2 + 1 = 6 possible widths and positions together.",
  "How many rectangles, including squares, can you trace in a complete grid with three columns and two rows?",
  [
  "There are four vertical lines. As above, they provide six different left-and-right pairs.",
  "Two rows need three horizontal lines. The upper line can pair with two lower lines, and the middle line can pair with the bottom. That gives three pairs.",
  "Each vertical pair works with every horizontal pair. Multiply 6 by 3 to get 18 rectangles."
],
  "Counting the six visible cells misses rectangles that use more than one cell. Interior lines can cross a larger rectangle without breaking its outside boundary.",
  "How many squares are included in those 18 rectangles?",
  "Six individual cells are square. A 2 by 2 square can start at either of two columns. The total is eight, leaving ten rectangles that are not squares.");

coach("logic21",
  "Read the journey in two separate directions",
  "Think of a map as two measuring tapes crossing at your starting point. One tape measures east or west. The other measures north or south. A walk north leaves your eastward distance unchanged. Split the route into two calculations.",
  "For a turn, imagine facing the same way as the walker. Your right hand points east while facing north but west while facing south. After each turn, update the direction before writing the next distance. Walking distance includes all the detours. Direct distance uses only the final offsets.",
  "Rekha walks 7 m north, turns right for 12 m, turns right for 2 m and turns right again for 12 m. How far and in which direction is she from the start?",
  [
  "From north the first right turn means east. The next right turn means south and the last means west.",
  "The eastward and westward walks are both 12 m. They cancel fully. Her northward movement is 7 − 2 = 5 m.",
  "She finishes 5 m north of the start, facing west. A direct walk back would take her south."
],
  "Answering west gives the direction of her last movement. The question asks where she ended up compared with the start.",
  "From that finishing position she faces west and turns left for 8 m. Where is she now?",
  "Left from west is south. Walking 8 m south from 5 m north takes her 3 m south of the start.");

coach("logic22",
  "Read a family description from the inside out",
  "The phrase “my mother’s father” gives you two moves. Start with me, go to my mother and then to her father. That is my maternal grandfather. Maternal means connected through the mother and paternal means connected through the father.",
  "For sentences about photographs, separate the speaker from the person being described. Replace “my” with the speaker’s name. Words like only son and only daughter can identify someone precisely, but only when the family information supports that step.",
  "Tara tells a friend, “The woman in this photograph is the mother of my father’s only son.” Tara and her brother share both parents. Who is shown?",
  [
  "Begin with “my father”. Since Tara is speaking, the phrase identifies Tara’s father.",
  "His only son must be Tara’s brother. The sentence already tells us she has a brother, and Tara herself is his daughter.",
  "The woman is the mother of that brother. Since the siblings share both parents, she is also Tara’s mother."
],
  "Stopping at “only son” gives the brother, an intermediate person. Read the outside words “the mother of” before choosing the final answer.",
  "A boy points to a woman and says, “Her father is my mother’s father. She is my mother’s younger sister.” Who is she to him?",
  "She is his maternal aunt. The shared grandfather places the women in the same family, and the sister clue identifies the exact link.");

coach("logic23",
  "What changes when two people swap places?",
  "Number seats from the same end before comparing two positions. A person ranked fifth from the right has four people farther right. If the row contains twenty people, removing those four leaves position sixteen when counted from the left.",
  "When two people exchange seats, their old positions remain in the row. Each person inherits the other person’s rank. This lets you combine two descriptions of a single seat, even when the descriptions refer to different people at different times.",
  "Mira is 9th from the left and Jay is 12th from the right. They exchange places. Mira is now 16th from the left. How many people are in the row, and how many stood between them originally?",
  [
  "Mira’s new seat was Jay’s original seat. That seat is 16th from the left and 12th from the right.",
  "There are 15 people to its left and 11 to its right. Add the person occupying it to get 15 + 1 + 11 = 27.",
  "Originally the left ranks were 9 and 16. The positions strictly between them run from 10 to 15. That gives six people."
],
  "Adding 9 and 12 combines ranks of different seats. First find two ranks that describe the very same seat.",
  "After the exchange what is Jay’s rank from the right?",
  "Jay occupies position 9 from the left in a row of 27. There are 18 people to his right, so his right rank is 19.");

coach("logic24",
  "Start from what stays fixed",
  "Some questions measure an object twice. Find the quantity that stays fixed. When sweets move between children, the total stays fixed. When everyone gets older together, the difference between their ages stays fixed.",
  "A ratio such as 2 to 5 describes equal-sized shares. The first person has two shares and the second has five. The difference is three shares. If you know the real difference, divide by three to find the value of one share.",
  "Two sisters are 12 years apart. Four years from now their ages will be in the ratio 2 to 5. How old are they today?",
  [
  "Moving forward four years adds four to each age. The gap between the ages is still 12 years.",
  "In the future ratio, the gap is 5 − 2 = 3 shares. Each share must represent 12 ÷ 3 = 4 years.",
  "The future ages are 8 and 20. Subtract four from each to return to today. The sisters are 4 and 16 years old."
],
  "Giving 8 and 20 correctly solves the future ratio but misses the word “today”. Label each pair of ages with its time.",
  "Two brothers are 8 years apart. Two years ago their ages were in the ratio 3 to 5. Find their current ages.",
  "The gap of two shares equals eight years, so a share is four. Their earlier ages were 12 and 20. Add two years to get 14 and 22.");

coach("logic25",
  "Count the days you actually cross",
  "The day of the week moves one step at midnight. To go from Monday morning to Tuesday morning, you cross one midnight. Count the gap between dates in midnights.",
  "The same date in two successive months is separated by the length of the earlier month, provided both dates exist. A 28-day month shifts the weekday by zero places, 29 days by one, 30 by two and 31 by three. These are the leftovers after removing whole weeks.",
  "In a leap year, 1 February is a Thursday. What weekday is 10 March?",
  [
  "February has 29 days in a leap year. The gap to 1 March is four complete weeks plus one day. Move from Thursday to Friday.",
  "From 1 March to 10 March, count nine more midnights. A complete week leaves the weekday unchanged, so only two more steps matter.",
  "Friday advances to Saturday and then Sunday. The answer is Sunday. The full gap was 29 + 9 = 38 days, or five weeks and three days."
],
  "Counting ten extra days from 1 March counts the first date twice. Subtract the two date numbers for a gap within one month.",
  "A clock hand moves 30 degrees every hour. How far does it travel between 2 o’clock and half past four?",
  "The gap is two and a half hours. Two hours give 60 degrees and another half hour gives 15. The hand travels 75 degrees.");

coach("logic26",
  "Find the smallest possible overlap",
  "Think of students putting a hand up for each activity they join. Two raised hands might belong to one person who joined both groups. This is why adding the group sizes can give a total larger than the class.",
  "When you know how many people are in neither group, subtract them from the class first. The result counts every person in at least one group once. Compare that number with the total raised hands. Every extra hand identifies one person counted twice.",
  "In a class of 55, 32 students dance, 26 sing and 9 do neither. How many sing but do not dance?",
  [
  "Remove the nine students outside both groups. This leaves 55 − 9 = 46 students in at least one activity.",
  "Adding the activity totals gives 32 + 26 = 58. The excess 58 − 46 = 12 counts students in both groups.",
  "Of the 26 singers, 12 also dance. Subtract them to get 14 who sing only. The four regions are 20, 12, 14 and 9, adding to 55."
],
  "Subtracting 55 from 58 gives just three. That would assume everyone took part, ignoring the nine students outside both circles.",
  "Without information about those doing neither, what is the smallest possible overlap for the same two group sizes?",
  "Three. Even if every one of the 55 students takes part, the 58 memberships force at least three double counts.");

coach("logic27",
  "Try to break a conclusion",
  "Imagine the given statements as rules for arranging people in a room. A conclusion is certain only if every arrangement allowed by those rules makes it true. One valid arrangement where it fails is enough to show that it is uncertain.",
  "The word “some” means at least one. It could include everybody. The word “all” puts a group inside another group but does not tell you how many extra people the larger group has. Keep a named example in mind whenever a statement guarantees someone exists.",
  "All dancers are fit. Some fit people are writers. Must some dancers be writers?",
  [
  "Create a tiny example. Let Leena be a dancer who is fit. Let Arun be a fit writer. Give neither person another role.",
  "Both original statements hold. Every dancer in this example is fit, and at least one fit person writes.",
  "The only dancer, Leena, is not a writer. This one valid arrangement shows that “some dancers are writers” is possible but not guaranteed."
],
  "Saying “no dancer writes” goes too far as well. Leena could begin writing without breaking either original rule.",
  "All volunteers have badges. Some volunteers are artists. Must some artists have badges?",
  "Yes. Take one volunteer who is an artist. Every volunteer has a badge, so that same person is an artist with a badge. Here the shared person is guaranteed.");

coach("logic28",
  "Distinguish a clue from proof",
  "If two things happen together, one might cause the other. They could also be responses to a third event. On a hot day, ice cream sales and fan use can both rise. Selling ice cream did not necessarily make anyone switch on a fan.",
  "An argument has a claim and reasons offered for believing it. To weaken a claim about cause, look for another change that could explain the result. To strengthen it, look for a fair comparison where the suspected cause is the main difference.",
  "A coaching centre introduces morning quizzes. Its average exam score rises from 60 to 72. Which new fact would make the claim “quizzes caused the increase” less convincing?",
  [
  "Separate the observation from the claim. A score increase of 12 points is observed. The reason for the increase is still open.",
  "Suppose the second exam contained much easier questions. Even a group with unchanged skills could score more on that exam.",
  "The easier paper gives another explanation. It weakens the claim that the quizzes caused the entire gain, while leaving room for some benefit."
],
  "An alternative explanation need only make the conclusion less certain. It need not prove that the quizzes were useless.",
  "Would a similar group taking both papers without quizzes help test the claim?",
  "Yes. If both groups improved equally, a shared change such as paper difficulty becomes more plausible. A larger gain among quiz takers would support further investigation.");

coach("logic29",
  "Apply an exception only when it fits",
  "Imagine a library clerk sorting applications into three trays. One is for direct approval, one for review and one for rejection. Some exam questions include an exception that sends an otherwise unsuccessful application for review. Read what happens next as carefully as the conditions themselves.",
  "An exception may permit exactly one missing qualification. Check every other requirement before using it. Words such as “at most” include the number stated. “Less than” excludes that number. Testing a person exactly on the boundary helps expose the difference.",
  "A workshop accepts students aged 18 or above who score at least 70. Applicants meeting the age rule and scoring 65 through 69 go for review. Others are rejected. What happens to Asha, aged 18 with 69 marks?",
  [
  "The minimum age includes 18, so Asha passes the age condition. Record this before checking the marks.",
  "A score of 69 falls one short of direct admission. Now examine the review provision because the ordinary route failed.",
  "The score lies in the inclusive range 65 through 69 and the age rule is met. Asha goes for review. Admission has yet to be decided."
],
  "Rounding 69 to 70 creates a permission the rules never gave. Apply each boundary exactly as printed.",
  "Under the same rules, what happens to an applicant aged 17 who scored 88?",
  "The age condition fails. Both direct entry and review require age 18 or above. The stated outcome is rejection.");

coach("logic30",
  "Separate what happened from what you guessed",
  "A classmate walks past you without answering. You saw the classmate walk past. You might guess that they deliberately ignored you. Perhaps they were distracted or could not hear. A question gives them room to explain.",
  "An emotionally aware response recognises what someone may feel while keeping the practical problem in view. For a small misunderstanding, privacy and a specific offer of help can prevent embarrassment. If the situation involves repeated harm, use the appropriate support process instead of leaving the person alone with it.",
  "A teammate falls silent during a presentation. The audience starts whispering. What can you do right away?",
  [
  "Notice the pause without labelling your teammate careless or unprepared. They may simply need a moment to find the next point.",
  "Offer a short prompt linked to the slide, such as “We were about to compare the two figures.” Leave time for them to continue.",
  "If they still need help, offer to take this slide and hand back the next. This keeps the presentation moving and preserves their chance to speak."
],
  "Taking over everything immediately can make the teammate feel unable to contribute. A small prompt gives them a chance to recover first.",
  "Afterwards they say, “I ruined everything.” What is a useful first reply?",
  "“That looked stressful. Would you like to talk about where you got stuck?” It acknowledges the feeling and invites a practical discussion without endorsing the harsh judgement.");
