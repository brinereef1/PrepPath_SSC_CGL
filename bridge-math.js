;(()=>{
function sections(start,text){
 text.trim().split(/\n\s*\n/).forEach((block,i)=>{
  const [heading,body,q]=block.split('\n')
  bridge('math'+(start+i),heading,body,q.split('|'))
 })
}
sections(1,`
How to read the marks
Each labelled mark is one equal step from the next. Travel right to add a positive number and left to subtract it. A number such as −4 tells you where you are. A direction such as “move 4 steps left” tells you how to change your position. The same digit can appear in both instructions. Start at 0 and move left four times. Then move right just once. You land at −3, a greater number even though its digit is smaller.
A diver is at −6 m relative to sea level. She rises 4 m and descends 1 m. What is her new position?|−3 m|−11 m|3 m|−1 m|Start at −6. Move four marks towards zero to reach −2, then one mark left to reach −3.

Why multiplication comes before addition
Imagine three bags with four apples each and two loose apples. Writing 3 × 4 + 2 keeps the three equal groups together. You total those groups first. Brackets change the groups. For 3 × (4 + 2), every bag contains six apples. When division and multiplication occur together, work left to right because they share a priority. The same applies to subtraction and addition. The word “of” in half of 20 also means multiply.
A shop packs 4 boxes of 6 pens and adds 3 loose pens. How many pens are there?|27|36|13|24|The three loose pens are added once. Four boxes give 24 pens, and 24 + 3 = 27.

How division reveals a factor
A factor fits a number with nothing left. Divide 20 by 6 and you get 3 whole groups with 2 left. Those 2 are the remainder. Division by 5 gives four exact groups, so 5 is a factor and 20 is a multiple of 5. A prime is greater than 1 and has only two positive factors. The number 1 has just one. The number 2 is the only even prime because every larger even number also has 2 as a factor.
Which number has exactly three positive factors?|49|47|45|42|The complete list for 49 is 1, 7 and 49. A square of a prime has exactly these three kinds of factors.

What happens to equal remainders?
Think of 26 and 38 sweets packed in groups of 6. Each pile has 2 left over. Subtracting the smaller pile from the larger removes those two leftovers from both. The difference, 12, must be a whole number of packs. To find the largest pack size that leaves the same remainder across several piles, find the HCF of the differences. Then check each original pile. The leftover must be smaller than the pack size.
Which is the largest divisor that leaves equal remainders when dividing 29, 47 and 77?|6|3|9|12|The differences are 18 and 30. Their highest common factor is 6. Each original number leaves 5 on division by 6.

Compare fractions without guessing
The fraction bar means division. For 2/3 and 3/5, imagine identical strips divided into fifteenths. The first covers 2 × 5 = 10 pieces and the second covers 3 × 3 = 9. This is why cross multiplication works with positive denominators. The same idea of keeping value unchanged helps with decimals. In 0.6 ÷ 0.03 multiply both numbers by 100 to count hundredths instead of units. Now 60 ÷ 3 = 20.
Which fraction is greater, 5/8 or 7/12?|5/8|7/12|They are equal|The values cannot be compared|Use a denominator of 24. The fractions become 15/24 and 14/24. The first is greater by one twenty-fourth.

Why perfect squares need pairs
Write 36 as 6 × 6. Each 6 contains a 2 and a 3, so all the prime factors appear in pairs. To make a whole number into a square by multiplication, find every prime that has an unpaired copy. Give each one a partner. For 12 = 2 × 2 × 3 the only missing partner is a 3. Multiplying by 3 makes 36. The square root symbol √ asks for the non-negative value whose square gives the original number.
What is the smallest positive whole number you can multiply 45 by to get a perfect square?|5|3|9|15|45 is 3 × 3 × 5. A second 5 gives 225, which is 15².

When do you divide and when do you multiply?
Listen for what is missing. “What is 20% of 50?” gives a whole and a rate. Take 20 of the 100 equal shares, so multiply 50 by 20/100. “10 is what percent of 50?” gives both amounts. Divide 10 by 50 and multiply by 100. “20% of what is 10?” gives the value of 20 shares. Divide 10 by 20 for one share, then multiply by 100 to recover the whole.
A student answered 24 questions correctly, which was 80% of the test. How many questions were on it?|30|20|32|40|Eighty shares represent 24. Ten shares represent 3. Ten lots of ten shares make the full 30 questions.

Join two comparisons through their shared quantity
Suppose A to B is 3 to 4 and B to C is 2 to 5. B appears twice with different numbers of parts. Make the parts comparable before putting the ratios together. Double both sides of the second ratio to get 4 to 10. Now B means four parts in both statements. The combined ratio A to B to C is 3 to 4 to 10. Check that 4/10 simplifies back to 2/5.
Red to blue counters are in the ratio 2 to 3. Blue to green are in the ratio 6 to 5. What is red to green?|4 to 5|2 to 5|3 to 5|5 to 4|Double the first pair to get 4 red for 6 blue. The second pair gives 5 green for the same 6 blue.

How to combine unequal groups
Suppose one pupil scores 90. Three other pupils have an average of 50. Averaging 90 and 50 would give the first pupil the same influence as all three others together. Recover each group total first. The second group earned 3 × 50 = 150 marks. Now divide 90 + 150 by all four pupils to get 60. Your answer should lie closer to the average of the larger group.
Two batches have 8 and 12 pupils. Their mean scores are 70 and 80 respectively. Find the combined mean.|76|75|74|78|Their totals are 560 and 960. Divide 1,520 by 20 for 76. The larger group pulls the result closer to 80.

Why equal gain and loss rates may still lose money
A ₹100 purchase sold at 10% profit gains ₹10. A ₹200 purchase sold at 10% loss loses ₹20. Matching percentages cancel only when the underlying costs match. If two goods sell at the same price, the one sold at a loss originally cost more. Work backwards for both costs and combine the amounts before calculating the overall percentage. This keeps a small cheap item from counting as heavily as an expensive item.
An article bought for ₹400 gains 10%. Another bought for ₹600 loses 10%. Find the net result.|2% loss|No gain or loss|2% profit|10% loss|The gain is ₹40 and loss is ₹60. Net loss is ₹20 on a total cost of ₹1,000, or 2%.

Keep track of what remains
A discount of 10% leaves 90% to pay. If a second discount takes off 20%, you pay 80% of what was left. Test the rule on a ₹100 price tag. The first reduction leaves ₹90. The second removes ₹18, leaving ₹72. A single discount of ₹28 would reach the same price. Starting with ₹100 makes the saving in rupees equal to the percentage when the original amount is unknown.
A 25% discount is followed by another 20% discount. What single discount gives the same final price?|40%|45%|50%|35%|Start at ₹100. After the first reduction ₹75 remains. The second removes ₹15. Paying ₹60 means saving 40%.

Match the rate to each interest period
Per annum means per year. When a quoted annual rate is compounded half-yearly, interest is added every six months. Each six-month interval gets half the stated annual rate, and there are two intervals in a year. At 10% per year on ₹100, the first period earns ₹5. The second starts with ₹105 and earns ₹5.25. For quarterly compounding divide the annual rate by four and count four periods each year.
₹1,000 earns 8% per year compounded half-yearly. Find the interest earned in one year.|₹81.60|₹80|₹83.20|₹1,081.60|Each period earns 4%. The first adds ₹40 and the second adds 4% of ₹1,040, or ₹41.60. The question asks for interest only.

Why a larger investment can earn a smaller share
Capital means the money placed in a business. When profit is divided in proportion to capital and time, ₹600 invested for two months earns the same weight as ₹300 for four months. Both give 1,200 rupee-months. Before sharing profit, put every duration into the same unit. An investment made at the beginning of July and kept through December lasts six months. Include July because the money was already in the business during that month.
One partner invests ₹4,000 for 9 months and another invests ₹6,000 for 4 months. What is the first partner’s share of ₹5,000 profit?|₹3,000|₹2,000|₹2,500|₹3,600|The contributions are 36,000 and 24,000 rupee-months. Reduce to 3 and 2 parts. The first gets three fifths.

What leaves a well-mixed container?
Stir a drink until every spoonful has the same composition. If you remove one fifth of the drink, you also remove one fifth of every ingredient. Adding pure water restores the level without restoring the juice you took out. After stirring again, the next removal takes one fifth of the juice still present. Start each round with the new quantity. A simple way to keep track is to multiply by the fraction that stays each time.
A 20 L container starts full of pure juice. Twice, 10 L of the well-mixed contents are removed and replaced with water. How much juice remains?|5 L|0 L|10 L|15 L|The first replacement leaves 10 L of juice. The second removes half of that remaining juice, so 5 L stays.

Which speed lasts longer?
For equal time at two speeds the ordinary average works. One hour at 20 km/h and another at 60 covers 80 km in two hours, giving 40 km/h. For equal distances the slow part lasts longer. Covering 60 km at each speed takes three hours and one hour, so the average becomes 120 ÷ 4 = 30 km/h. When you cannot remember which formula applies, list the distance and time for each section.
For 30 minutes a rider goes at 20 km/h, then for 90 minutes at 40 km/h. Find the average speed.|35 km/h|30 km/h|32 km/h|36 km/h|The first half hour covers 10 km. The next 1.5 hours cover 60 km. Divide 70 km by 2 hours.

Recover the boat’s own speed
Downstream means travelling with the water. Upstream means moving against it. Suppose a boat travels at 14 km/h downstream and 8 km/h upstream with the same motor setting. Adding the speeds counts the motor twice while the current cancels. Half of 22 gives 11 km/h in still water. The gap between 14 and 11 is the current, 3 km/h. This method assumes that the current and motor speed stay steady.
A boat covers 48 km downstream in 3 hours and 48 km upstream in 6 hours. What is its speed in still water?|12 km/h|4 km/h|10 km/h|16 km/h|The two speeds are 16 and 8. Their average is 12. Half their difference gives the current, 4.

Find a missing worker’s rate
If a pair completes a job in 10 days, together they finish one tenth each day. If one person alone needs 15 days, their daily share is one fifteenth. The second person contributes the difference. With a 30-unit job, the pair makes 3 units and the first person makes 2. That leaves one unit daily for the second person, who needs 30 days alone. Subtract daily outputs instead of the number of days.
Two people can complete a task in 6 days together. One needs 10 days alone. How many days does the other need alone?|15|4|16|12|Use 30 units. The pair does 5 every day and the first person does 3. The other does 2 daily, so needs 15 days.

Make one unknown disappear
Two equations may describe the same two unknown amounts. Imagine two bags and a notebook cost ₹70, while one bag and the identical notebook cost ₹45. Write 2b + n = 70 and b + n = 45. Subtract the whole second purchase from the first. Both notebooks cancel and one bag remains. Its price is ₹25. Put that price back in the second purchase to find the notebook costs ₹20.
Two pens and a folder cost ₹58. One pen and the same type of folder cost ₹39. What is the folder price?|₹20|₹19|₹29|₹38|The difference of ₹19 is the price of one pen. Subtract that from ₹39 to find the folder price of ₹20.

What does one divided by x mean?
The symbol 1/x means the reciprocal of x. For example, the reciprocal of 4 is ¼. Their product is 1. That is why the middle term 2ab in the square of x + 1/x reduces to 2. For a cube, the extra terms are 3ab(a + b). With these reciprocal values that becomes three times the original sum. Since division by zero is undefined, this argument always assumes x is nonzero.
If x + 1/x = 4, what is x² + 1/x²?|14|16|12|18|Square the sum. The square is 16 and includes 2 × x × 1/x = 2. Remove that 2 to get 14.

How to clear a root from a denominator
A denominator is the bottom part of a fraction. To remove a root from √3 + 1 in the denominator, use its partner √3 − 1. These expressions are called conjugates. Multiplying them cancels the middle terms, leaving 3 − 1 = 2. Multiply both top and bottom of the fraction by the partner so the value stays unchanged. This process is called rationalising the denominator.
Simplify 2/(√5 + 1).|(√5 − 1)/2|(√5 + 1)/2|√5 − 1|2√5|Multiply top and bottom by √5 − 1. The denominator becomes 5 − 1 = 4 and the numerator is 2(√5 − 1). Cancel a factor of 2.
`)

sections(21,`
How to find where a line crosses an axis
The x-axis is the horizontal line through zero. Every point on it has height zero, so set y to zero when looking for this crossing. The y-axis is vertical. Every point on it has x = 0. Try the rule 2x + y = 8. At y = 0 you get 2x = 8, so the point is (4, 0). At x = 0 you get y = 8, so the other crossing is (0, 8).
Where does the line 3x + 2y = 12 cross the y-axis?|(0, 6)|(4, 0)|(0, 4)|(6, 0)|Put x = 0 on the vertical axis. Then 2y = 12. Divide by 2 to get y = 6.

Can three sticks close into a triangle?
Place the longest stick flat on a table. Attach the other two sticks at its ends and bring their free tips together above the table. If their combined length equals the longest stick, they can only meet when laid flat along it. If shorter, they cannot meet at all. The two shorter lengths must add to more than the longest. A triangle with three equal sides is equilateral. One with no equal sides is scalene.
Which group can form a triangle with positive area?|4, 6, 9|3, 7, 10|2, 4, 7|5, 5, 11|Add the two shorter lengths. Their sum must exceed the longest side. Only 4, 6, 9 works because 4 + 6 = 10, which is greater than 9.

What do the construction words mean?
A vertex is a corner. A midpoint cuts a side into two equal lengths. A bisector divides something into two equal parts. A perpendicular forms a square corner of 90°. These words tell you where to put a ruler. For a median, draw from a vertex to the midpoint of the opposite side. For an altitude, draw from the same vertex at 90° to the opposite side or its extension. The two lines can differ.
The distance from a triangle’s centroid to the midpoint of a side along a median is 4 cm. How far is the centroid from the opposite vertex?|8 cm|2 cm|6 cm|12 cm|The two sections of a median are in the ratio 2 to 1, measured from the vertex. The longer piece is twice 4 cm.

Read the triangle matching codes
S stands for side and A for angle. SSS compares all three sides. SAS compares two sides and the angle where they meet. ASA compares two angles and the side between them. RHS is for right triangles with matching hypotenuse and one other side. These tests can prove two triangles have identical size and shape. With AAA only the angles match. An enlarged drawing keeps all the angles, so AAA alone cannot settle the size.
Two triangles each have sides 5 cm and 7 cm with a 40° angle between those sides. Which test proves congruence?|SAS|AAA|RHS|SSS|You know two lengths and their included angle. That is side, angle, side in order.

Which angle rule belongs to the circle?
An arc is a portion of the circumference. To measure the angle made by an arc, draw lines from its two ends to a chosen point. If that point is on the opposite arc, its angle is half the central angle for the original arc. A cyclic quadrilateral has all four corners on the circle. Its opposite angles see the two parts of a complete turn. Half of their combined 360° is 180°, so opposite angles add to 180°.
An angle on the circumference measures 38°. What is the central angle on the same intercepted arc?|76°|19°|142°|38°|The angle at the centre is twice the angle at the edge on the same arc. Twice 38° is 76°.

Which common tangent formula should you use?
A common tangent touches both circles. Draw the two radii at the points of contact. Both are perpendicular to the tangent. When the centres lie on the same side, the difference between the radii gives the height of a right triangle. When they lie on opposite sides, add the radii for the height. The line joining the centres is the hypotenuse in both cases. Use Pythagoras to find the length between the contact points.
Two circles have radii 3 and 5 cm. Their centres are 17 cm apart. How long is the transverse common tangent between the contact points?|15 cm|8 cm|12 cm|16 cm|For a transverse tangent add 3 + 5 = 8. The length is √(17² − 8²) = √225 = 15 cm.

Why all exterior angles add to a full turn
Walk around a convex polygon and turn at every corner. On reaching the starting direction again, you have made a full 360° turn. A regular polygon has equal sides and equal angles. Its turns are equal, so divide 360° by the number of corners to get each exterior angle. Each turn and its interior angle form a straight line. A regular hexagon has six turns of 60° and six inside angles of 120°.
A regular polygon has exterior angles of 24° each. How many sides does it have?|15|12|24|18|It takes 360 ÷ 24 = 15 equal turns to complete the circuit. Each corner contributes one turn.

How to picture a ring
Two circles are concentric when they have the same centre. The ring between them has an outer radius R and an inner radius r. Think of removing a small circular sticker from a larger disk. The area left is πR² − πr². This differs from the area of a circle whose radius equals the thickness of the ring. Even a thin ring can cover a large area if it runs around a very large disk.
A circular pond of radius 5 m has a 2 m wide path around the outside. Find the area of the path.|24π m²|4π m²|12π m²|49π m²|The outer radius is 5 + 2 = 7 m. Remove the pond area from the full disk to get π(49 − 25) = 24π m².

How far is one corner from the opposite corner?
Imagine stretching a string from one bottom corner of a box to the opposite top corner. Start on the floor. The diagonal across a rectangular floor with sides 6 and 8 has length √(36 + 64) = 10. Now lift the far end to the top of a box with height 5. The floor diagonal and vertical edge form another right angle. Use Pythagoras again to find the string length √(100 + 25).
A cuboid has dimensions 2 cm, 3 cm and 6 cm. Find its longest internal diagonal.|7 cm|11 cm|5 cm|9 cm|Square each distance before adding. The sum is 4 + 9 + 36 = 49, whose square root is 7.

How a cone opens out
Imagine cutting a paper cone along a sloping edge and opening the paper flat. It forms a sector. The sector radius is the slant height, and the curved edge wraps exactly around the base of the cone. Its area is half the curved edge length times the sector radius. That gives ½ × 2πr × l = πrl, where l means slant height. Add the circular base only if the object is closed underneath.
A cone has radius 6 cm and slant height 9 cm. How much paper covers its curved side alone?|54π cm²|90π cm²|36π cm²|18π cm²|Use π times radius times slant height. Multiply 6 by 9 and leave the open base out.

Why doubling a radius gives eight times the volume
A solid grows in three directions. If you double every length, a box holds twice as many layers, with twice as many rows and twice as many columns per layer. This gives 2 × 2 × 2 = 8 times the original volume. The same scaling applies to spheres because the radius appears three times in r³. Surface area uses only two directions, so doubling the radius multiplies surface area by four.
A sphere’s radius is tripled. How many times the original volume is the new volume?|27 times|9 times|3 times|6 times|The volume factor is the cube of the length factor. Three times three times three gives 27.

Where the standard angle values come from
Cut an equilateral triangle of side 2 down its middle. The halves have angles 30°, 60° and 90°. Each has a short leg of 1, a hypotenuse of 2 and a longer leg √3 by Pythagoras. Looking from the 30° corner gives sine 1/2, cosine √3/2 and tangent 1/√3. For 45°, split a unit square diagonally. Both short sides are 1, so tangent is 1 and the hypotenuse is √2.
An acute angle has opposite side √3 and hypotenuse 2. Which standard angle fits?|60°|30°|45°|90°|The ratio √3/2 is the sine at the 60° corner. The 30° corner faces the shorter side of length 1.

Read reciprocal names in pairs
Two numbers are reciprocals if their product is 1. Secant is 1 divided by cosine. Cosecant is 1 divided by sine. Cotangent is 1 divided by tangent wherever these expressions exist. For example, when cosine is 3/5, secant is 5/3. Divide sin²θ + cos²θ = 1 throughout by cos²θ. The first fraction becomes tan²θ, the second becomes 1, and the right side becomes sec²θ. This gives a way to check the identity.
For an acute angle with tan θ = 2, what is sec²θ?|5|4|3|√5|First square the tangent to get 4. Then use sec²θ = 1 + tan²θ to obtain 5.

Two observation points give two equations
When you walk towards a tower, the height stays fixed. Let the nearer horizontal distance be x. If you walked 12 m towards it, the earlier distance was x + 12. At either point, multiply the distance by the tangent of the angle of elevation to get the same rise. Set those two products equal. Solve for the near distance first, then find the height. Keep both observations at the same eye level.
From a point on level ground the angle up to the top of a vertical pole is 45°. From a second point 8 m directly farther away, the tangent of that angle is ½. How tall is the pole?|8 m|4 m|12 m|16 m|At the nearer point the height is x because tan 45° is 1. At the farther point the height is (x + 8)/2. So 2x = x + 8 and x = 8.

Difference in percentage points or percentage change?
When the share of learners passing goes from 40% to 50%, a subtraction gives a difference of 10 percentage points. To find the relative increase in the pass rate, compare that change with the old rate. Divide 10 by 40 to get ¼, a 25% increase. These two statements describe the same change in different units. If the total number of learners varies, you also need the two group sizes to calculate the change in the number passing.
A share goes from 20% to 25%. What is its relative increase?|25%|5%|20%|125%|The increase is 5 percentage points. Dividing 5 by the initial 20 gives 0.25, or 25%.

Where does an exact boundary value go?
Suppose a chart groups ages into 10 to under 20 and 20 to under 30. Put a person aged exactly 20 in the second group. The notation [10, 20) means include the left endpoint and exclude the right endpoint. The midpoint is halfway between the limits. For that first interval, the midpoint is 15. Use it to plot the group on a frequency polygon. You cannot tell from the graph alone how many people were exactly 15.
How many of 10, 14, 19, 20 and 21 belong in the interval [10, 20)?|3|2|4|5|Include 10, 14 and 19. The round bracket at 20 excludes that endpoint and 21 is above the upper limit.

What changes the centre and what changes spread?
Take the scores 3, 5 and 7. The middle value and mean are both 5. Their distances from the mean are 2, 0 and 2. If each score doubles to 6, 10 and 14, the distances double to 4, 0 and 4. Standard deviation doubles too. But if the same fixed bonus is added to every score, the mean moves with the scores and those distances stay exactly the same.
A group has mean 12 and standard deviation 3. Every score is multiplied by 2 and then increased by 5. What is the new standard deviation?|6|11|29|8|Multiplication by 2 doubles the spread to 6. The fixed 5 shifts all scores equally, leaving the spread at 6.

How to interpret at least one
“At least one” includes one, two and every higher count that is possible. The only way to miss the target is to get none. Because an event and its opposite have probabilities adding to 1, you can often do one short calculation instead of listing several cases. When two trials are independent, what happens on the first does not change the next chance. Multiply the chances of failing each trial, then subtract that product from 1.
A fair coin is tossed three times. What is the probability of at least one head?|7/8|3/8|1/2|1/8|No heads means three tails. Its probability is ½ × ½ × ½ = 1/8. Subtract from 1 to get 7/8.

Recover the total from two different marks
When two percentages refer to the same exam, their difference is a percentage of the full marks. Suppose the first candidate is 8 marks below the pass line and the second is 12 above. The gap is 8 + 12 = 20. If their percentages differ by 5 points, those 5 points represent 20 marks. Divide to find that 1% is 4 marks. The paper is therefore out of 400.
One candidate scores 40% and fails by 10. Another scores 50% and passes by 20. What is the pass mark?|130|120|150|140|The gap of 30 marks equals 10% of the total. Full marks are 300. The first candidate scored 120 and needed 10 more, so the pass mark was 130.

Count workers before combining pair rates
Suppose you know how much A and B do together each day, and you also know the rates of B with C and C with A. Write the names out as A + B, B + C and C + A. Each worker appears twice. When you add the three pair outputs you count every contribution twice, so divide that sum by two to find the whole team’s rate. If a problem gives times, convert them to rates first.
A and B make 10 units daily, B and C make 14, and A and C make 12. How many units can all three make in a day?|18|36|12|24|The sum of the three outputs is 36. Every worker appears twice, so the team makes 36 ÷ 2 = 18 units.
`)
bridge('dest1','A keystroke is smaller than a word','Type the words Red bus on a blank line. They take seven characters, including the space. Add a full stop and you have eight. Now copy the same line again with exactly the same capital letters and spacing. The practice test compares the finished text, so extra spaces and missing punctuation matter. Build accuracy on short lines before trying a whole passage. Use the final comparison to find where you first lost your place.', ['Count the characters inside “Blue pen.” Include the space and full stop. How many are there?','9','7','8','10','Blue has four letters, pen has three. Add one space and the full stop to get nine.'])
})()
