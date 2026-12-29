;(()=>{
function teach(start,text){
 text.trim().split(/\n\s*\n/).forEach((block,i)=>{
  const [heading,intro,why,problem,steps,trap,question,answer]=block.split('\n').map(s=>s.trim())
  coach('math'+(start+i),heading,intro,why,problem,steps.split('|'),trap,question,answer)
 })
}
teach(1,`
Where are you, and which way are you moving?
Imagine a road with a bus stop marked 0. Each mark to the right is one metre farther east. Each mark to the left is one metre farther west. Standing at −3 means you are three metres west of the stop. The minus sign tells you which side you are on.
Move the slider to −3, then to −1. You travelled two metres to the right, so −1 is greater than −3. Now slide from 0 to 0.5. That point is halfway to 1. It has a place on the line even though it is not an integer. An integer has no fractional part. A rational number can be written as one integer divided by another nonzero integer, so both ½ and 3 qualify. We can write 3 as 3/1.
At sunrise the temperature is −3°C. It rises by 7°C, then falls by 6°C. Where does it finish?
Put your finger on −3. The first three degrees of warming bring you to 0. Four of the seven degrees are still to come.|Move four more places right to reach 4. The fall means you now move left. Four places get you back to 0 and two more take you to −2.|The final temperature is −2°C. Check by combining the changes first. A rise of 7 and a fall of 6 make a rise of 1 from −3.
If you got −1 by counting from 4, check your first move. Going from 4 to 3 is one step. The starting mark itself costs no steps.
You start at −1.5 and move three half-steps to the right. Where are you? Which number groups contain your answer?
You visit −1, then −0.5, then 0. Zero is a whole number, an integer and a rational number. In this course, counting numbers begin at 1.

What a digit is worth
Take ₹505. The first 5 represents five ₹100 notes. The last 5 represents five ₹1 coins. The zero holds the tens position open. Remove it and you have ₹55. The symbols look similar, but their positions tell you how many bundles of each size you have.
You can use those bundles to make calculations smaller. To subtract 38 from 62, exchange one ten for ten ones. Now 62 is five tens and twelve ones. Remove three tens and eight ones. Two tens and four ones remain, making 24. This exchange is what people call borrowing.
A class buys 5 packets of 18 pencils. The teacher puts 6 aside and shares the rest equally between 7 tables. How many pencils does each table get?
Break 18 into 10 and 8. Five tens make 50. Five eights make 40. The total is 90.|Take out the 6 reserved pencils before sharing. The amount to share is 90 − 6 = 84. Brackets show that the whole difference gets divided, as in (5 × 18 − 6) ÷ 7.|Seven groups of ten use 70 pencils. The remaining 14 give two more to each table. Each receives 12. Check by rebuilding the total, 7 × 12 + 6 = 90.
Writing 90 − 6 ÷ 7 would divide only the six reserved pencils. Read the expression back as a sentence to see whether it describes the story.
Four crates hold 25 bottles each. Twelve break. How many complete boxes of 8 can you fill?
Four lots of 25 make 100. After removing 12 you have 88. Eleven lots of 8 use all 88 bottles.

Which rows fit exactly?
Put 18 coins on a table. Can you arrange them in equal rows of 4? Four rows use 16 coins and leave 2, so 4 is not a factor of 18. Rows of 3 work exactly. With six rows of three, you have found two factors at once, 3 and 6.
Write the pairs for 18 in order, 1 × 18, 2 × 9 and 3 × 6. After passing the square root you only reverse pairs already found. This is why checking small divisors is enough to test for a prime. For 17, try the primes 2 and 3. The next prime, 5, is already larger than √17. Neither divides 17, so 17 is prime.
How many different positive factors does 60 have? Work it out without testing every number up to 60.
Halve 60 twice to get 15, then split 15 into 3 × 5. This gives the building blocks 2 × 2 × 3 × 5.|A factor may use zero, one or two copies of 2. For each of these three choices it can either include 3 or leave it out. That makes six combinations.|For each combination, choose whether to include 5. This doubles six to twelve. Even the choice with no primes counts, because it gives the factor 1.
A common count is 8, from giving every prime two choices. The repeated 2 has three choices since 4 also divides 60.
Which odd prime divides 98? How many positive factors does 98 have?
Split 98 as 2 × 7 × 7. Its odd prime factor is 7. There are two choices for the number of twos and three for sevens. The six factors are 1, 2, 7, 14, 49 and 98.

Are you splitting things or waiting for a match?
Imagine cutting a 12 metre rope and an 18 metre rope into pieces of one length without wasting anything. A piece must fit exactly into each rope. This is a factor question. If you want the longest possible piece, choose the highest common factor.
Now imagine the same numbers printed on bus timetables. One bus comes every 12 minutes, the other every 18. You need a future time reached by repeatedly adding either interval. This is a multiple question. The first time they coincide gives the least common multiple. On the diagram, look for the first highlighted number shared by the rows.
A teacher has 45 red beads and 60 blue beads. She wants the largest possible number of identical kits, using every bead. What goes into each kit?
The number of kits must divide both colour totals exactly. Try 5 kits. Each would get 9 red and 12 blue. Those quantities can still be split into three identical groups.|That makes 5 × 3 = 15 kits. Each has 3 red and 4 blue. These two numbers have no shared factor above 1, so there is no further equal split.|Check 15 × 3 = 45 and 15 × 4 = 60. Both totals match and no bead is left over.
The HCF here gives the number of kits. In the rope question it gives the length of one piece. Write the unit beside your answer before selecting an option.
Two reminders repeat every 9 and 15 minutes. They ring together at 10 am. When will both ring next?
The multiples of 15 are 15, 30, 45. The first one divisible by 9 is 45. Add 45 minutes to get 10:45 am.

Why fractions need equal pieces
Picture two identical rotis. Cut one into halves and the other into sixths. A half is much bigger than a sixth, so simply counting two pieces tells you very little. Cut that half into three equal pieces. Now it matches three sixths. You have changed how you describe the food without changing its amount.
The bottom number is the denominator, the number of equal parts in one whole. The top is the numerator, how many of those parts you have. Multiplying both by the same positive number means cutting each part into more pieces. On the slider, compare four eighths with one half. A decimal is another name for the same position, so 4/8 = 1/2 = 0.5.
A bottle has ¾ litre of juice. You pour ⅙ litre into a glass. How many litres are left?
Find a size that fits quarters and sixths. The multiples of 4 start 4, 8, 12. The multiples of 6 start 6, 12. Use twelfths.|Each quarter becomes three twelfths, so ¾ becomes 9/12. Each sixth becomes two twelfths, so ⅙ becomes 2/12.|Take two of the nine pieces away. Seven twelfths remain. Check that 7/12 is a little more than half, which makes sense because you removed less than a quarter.
Subtracting the denominators would change the size of a piece while you pour. Once the pieces match, keep that size and subtract only the counts.
How many ⅛ litre cups can you fill with ¾ litre of milk?
Each quarter contains two eighths. Three quarters contain six eighths, so six cups fit. This is what division by a fraction asks in this example.

What does the little raised number mean?
Make a square with five tiles along each side. There are five rows with five tiles in each row. The short way to write 5 × 5 is 5². The raised 2 counts the copies of 5 multiplied together. With three copies, 5³ means 5 × 5 × 5 = 125.
A square root reverses the tiling question. If a square covers 49 tiles, each row has seven because 7 × 7 = 49. The symbol √49 gives the non-negative root, 7. If you are instead solving x² = 49, then −7 also works because multiplying two negatives gives a positive.
A square courtyard contains 900 equal tiles. How many tiles form its outside border, one tile wide?
The side length is √900. Since 9 × 100 = 900 and 3 × 10 = 30, each side has 30 tiles.|The top and bottom rows use 60. The two vertical sides now have 28 uncounted tiles each because their corner tiles are included already.|Add 60 + 28 + 28 = 116. Another check is to remove a square of side 28 from the full square. The difference is 900 − 784 = 116.
Do not split a square root over addition. √(9 + 16) is √25 = 5. Adding √9 and √16 instead gives 7.
Work out 3⁴ ÷ 3² by writing out the factors. Why do we subtract powers?
Write four copies of 3 on top and two below. Each copy below cancels one above, leaving two copies, or 9. Subtraction counts the copies left.

Which amount is the whole?
Suppose you score 18 marks. Is that a high score? In a test worth 20 it is excellent. In a test worth 100 it means something very different. A percentage lets us compare the two by asking how many marks you would have earned out of 100 at the same rate.
In the first test, multiply both 18 and 20 by 5. You get 90 out of 100, or 90%. This is why the whole goes below the part in the fraction. To go the other way, start with a known whole and find 1% by dividing by 100. Multiply that small share by the percentage you want. On the grid, one square represents one hundredth of the whole.
A shop raises the price of a ₹600 bag to ₹750. What percentage discount would bring it back to ₹600?
The price gap is ₹150 either way. When measuring the increase, the starting price was ₹600. A quarter of ₹600 is ₹150, so the increase was 25%.|For the discount, the shop is now starting at ₹750. Mark this as 100%. One percent of ₹750 is ₹7.50.|Count how many ₹7.50 amounts fit into ₹150. There are 20, so the discount must be 20%. Check that 80% of ₹750 is ₹600.
Reversing a 25% increase with a 25% discount would remove ₹187.50. The rate stayed the same but the price it acted on grew.
A student scores 36 out of 45 in maths and 42 out of 60 in English. Which result is better as a percentage?
Simplify 36/45 to 4/5, which is 80%. Simplify 42/60 to 7/10, which is 70%. Maths is higher by 10 percentage points despite the lower raw score.

How much does one share represent?
A drink uses two cups of concentrate for every three cups of water. You can double both quantities and keep the taste the same. That is what the ratio 2 to 3 preserves. The actual amount depends on how large a cup you choose.
It helps to draw two boxes for concentrate and three for water. Each box must stand for the same amount. The whole drink fills five boxes, so the concentrate makes up 2/5 of it. The fraction 2/3 compares concentrate with water alone. Read which two things the question asks you to compare.
The ratio of boys to girls in a club is 4 to 7. There are 18 more girls than boys. Find the total membership.
Draw four equal boxes for boys and seven for girls. Match four on each side. The three extra boxes on the girls’ side represent the difference of 18.|Divide 18 by 3. Each box represents 6 children. The boys occupy four boxes, or 24 children. The girls occupy seven, or 42.|Add the two groups to get 66. The gap 42 − 24 is 18, so both pieces of information are satisfied.
If the number given is a difference, divide by the difference in parts. Only divide by the sum of parts when the number given is the whole.
The ratio of milk to water is 5 to 2. There are 12 litres of water. How much mixture is there?
The 12 litres cover two parts. One part is 6 litres. Seven parts in the full mixture give 42 litres. The milk alone is 30 litres.

How the average shares out a total
Three friends carry 2, 5 and 8 books. Move three books from the heaviest bag to the lightest. Everyone now carries 5 books. The total stayed at 15. Dividing 15 by 3 gave the same answer without having to move anything.
You can also work backwards. If 12 people average 20 years of age, their ages must total 12 lots of 20. That total is what changes when someone joins or leaves. If everybody simply grows one year older, the total rises by 12 while the average rises by just one year.
The average score of 20 students is recorded as 64. A score of 83 was copied as 38. What is the correct average?
The recorded total was 20 × 64 = 1,280. It includes 38 where 83 should appear.|Remove the incorrect 38 and put back 83. That raises the total by 45, so it becomes 1,325. The class size has stayed at 20.|Divide 1,325 by 20 to get 66.25. A shorter check is to share the extra 45 marks among 20 students, adding 2.25 to the old average.
An average of averages can mislead when the groups have different sizes. A group of 90 students contributes nine times as many scores as a group of 10.
A team of four averages 16 years. One person aged 22 leaves. Find the average age of those remaining.
Their original ages total 64. Subtract 22 to leave 42. Only three people remain, so divide by 3 to get 14 years.

What did the seller actually spend?
Imagine buying a used cycle for ₹1,500. It needs a tyre costing ₹300 before you can sell it. A buyer pays ₹1,980. The money you keep above your expenses is ₹180. Including the tyre matters because the seller paid for it as part of getting the cycle ready.
A profit percentage tells you the gain on each ₹100 spent. Here ₹1,800 is eighteen lots of ₹100. Divide the ₹180 gain by 18 and you get ₹10 per ₹100, or 10%. After a 10% profit, each ₹100 of cost has become ₹110 of selling price. This makes it possible to undo a sale when you only know the final price.
An article sells at a 15% loss for ₹1,020. At what price should it sell for a 12% profit?
Think in shares of the original cost. Losing 15 out of every 100 leaves 85. So 85 shares are worth ₹1,020.|One share is ₹1,020 ÷ 85 = ₹12. The original 100 shares therefore cost ₹1,200.|A gain of 12% needs 112 shares. Multiply 112 by ₹12 to get ₹1,344. The gain of ₹144 is 12% of ₹1,200.
Adding 12% to the loss-making sale price gives a gain on the wrong amount. Recover the original cost first whenever the question compares two sales.
An item sold at a 5% gain brings in ₹840. What would a sale at a 5% loss bring in?
The gain price represents 105 shares. Each is ₹8. The loss price represents 95 shares, so it is 95 × ₹8 = ₹760.
`)
teach(11,`
Follow the price tag through the sale
A shopkeeper pays the supplier one price, writes a second price on the label and collects a third price from the customer. Call them cost price, marked price and selling price in that order. A discount compares the customer’s payment with the label. A gain compares that payment with what the shopkeeper spent.
Suppose a ₹100 label has a 30% discount. You pay ₹70. This shortcut works because paying the original 100 parts minus 30 parts leaves 70 parts. If a second offer applies, those ₹70 become the new starting point. The original sticker no longer tells you how much the second offer saves.
Which deal is cheaper on a ₹1,500 backpack, 30% off or 20% off followed by another 15% off?
For one discount, keep 70 out of 100 parts. Since 1% of ₹1,500 is ₹15, the buyer pays 70 × ₹15 = ₹1,050.|For the second deal take off 20%, or ₹300. The new price is ₹1,200. Ten percent of this is ₹120 and five percent is ₹60.|The second reduction saves ₹180. The final payment is ₹1,020. This deal saves ₹30 more than the first.
Adding the two rates gives 35%. But the second discount acts on a smaller amount. The actual saving is ₹480 out of ₹1,500, which is 32%.
After a 25% reduction a pair of shoes costs ₹900. What was its marked price?
Paying 75% means paying three quarters. If three quarters cost ₹900, one quarter is ₹300. Four quarters cost ₹1,200.

Does the interest itself earn interest?
Imagine lending ₹100 for a year at 10% annual interest. Your initial ₹100 is called the principal. The extra ₹10 is the interest. The amount is the combined ₹110. Those three labels matter because exam options often include both the interest and the total amount.
With simple interest the same ₹100 is used for each year’s calculation. With annual compound interest the ₹10 joins the balance at the end of year one. Year two starts with ₹110, which generates ₹11. The extra rupee is 10% of the previous year’s ₹10 interest. Move the years slider and notice when the two bars first separate.
An amount of ₹5,000 grows at 8% a year for two years. What is the difference between compound interest calculated annually and simple interest?
One percent of ₹5,000 is ₹50, so 8% is ₹400. Simple interest adds ₹400 twice for a total of ₹800.|With compounding, the first year also adds ₹400. In year two the balance of ₹5,400 earns 8 × ₹54 = ₹432. Total interest is ₹832.|The difference is ₹32. Check by finding the extra interest earned on the first ₹400 alone. Eight percent of ₹400 is indeed ₹32.
If a rate is per year and time is given in months, first match their units. Nine months is 9/12 of a year, so simple interest for that period is three quarters of one year’s interest.
What simple interest does ₹2,400 earn in nine months at 10% per year?
The interest for twelve months is ₹240, or ₹20 per month. Nine months earn ₹180. The balance including the principal is ₹2,580.

Give equal weight to money and time
Two friends invest the same amount in a stall. One leaves it there all year and the other joins for the last six months. Under the usual exam agreement, the first investment earns twice the share because it supports the stall for twice as long.
Count each rupee for each month it stays invested. ₹100 left in for three months gives 300 rupee-months, the same contribution as ₹300 for one month. These products are comparison weights. Convert them to a ratio before dividing the actual profit.
Asha invests ₹6,000 in January and adds ₹3,000 at the start of May. Ravi invests ₹8,000 from January. They close the books at the end of December with ₹12,000 profit. What does Asha receive?
From January to April, Asha has ₹6,000 for four months. From May to December, she has ₹9,000 for eight. Her total weight is 24,000 + 72,000 = 96,000.|Ravi keeps ₹8,000 invested for twelve months. His weight is also 96,000. Equal weights mean one share each.|Divide the ₹12,000 profit into two equal shares. Asha receives ₹6,000. Check another way by counting her original ₹6,000 for twelve months and the extra ₹3,000 for eight.
Watch the wording at the change date. Joining after four months leaves eight months of a year. Joining in the fourth month can mean a different duration.
A partner puts in ₹9,000 for six months. How long must a second partner keep ₹6,000 invested to receive the same share?
The first contribution is 54,000 rupee-months. Divide by ₹6,000 per month to get nine months. The smaller investment needs more time.

Why the ingredient amounts use opposite gaps
A blend costs somewhere between its cheaper and dearer ingredients. If the target is very close to the cheaper price, you expect more of the cheap ingredient. This prediction gives you a quick way to catch a reversed ratio.
Imagine aiming for ₹60 per kg with ingredients costing ₹50 and ₹90. Each cheap kilogram saves ₹10 against the target. Each expensive kilogram goes ₹30 over it. Three cheap kilograms save exactly enough to cover one expensive kilogram. This balancing of savings and excess is the reason behind the alligation shortcut.
How many litres of 20% and 50% juice concentrates should be combined to make 15 litres at 32%?
Compare one litre of each with the target. The weaker drink has 12 percentage points too little juice. The stronger one has 18 points too much.|To balance the gaps, use 18 parts weak for 12 parts strong. Reduce this to 3 and 2. The five parts share 15 litres, so each part is 3 litres.|Use 9 litres weak and 6 litres strong. They supply 1.8 and 3 litres of pure juice. Together that is 4.8 litres out of 15, exactly 32%.
If you mix equal quantities, the average of the concentrations works. With unequal quantities, count the actual amount of pure ingredient in each batch before adding.
A 10 litre solution is 30% salt by volume. If 5 litres of water are added and volumes add, what is the new percentage?
The salt stays at 3 litres. The total becomes 15 litres. Three out of fifteen is one fifth, or 20%.

Choose the unit before the formula
A speed of 45 km/h means 45 kilometres in one hour at that steady pace. In two hours the same speed covers twice as far. In half an hour it covers half as far. This is why multiplying speed by time gives distance.
If the times come in minutes, either divide them by 60 or express your speed per minute. For example, 90 km/h is 90,000 metres in 3,600 seconds. Dividing both by 3,600 gives 25 metres per second. The familiar factor 5/18 comes from simplifying 1,000 metres divided by 3,600 seconds.
A bus covers 30 km in 40 minutes, waits for 10 minutes, then covers another 20 km in 25 minutes. Find its average speed for the trip, including the wait.
Think of one passenger timing the whole trip. Their clock runs for 40 + 10 + 25 = 75 minutes. The distance is 30 + 20 = 50 km.|Seventy-five minutes is one hour and a quarter, or 5/4 hours. The bus travels 50 km in five quarters of an hour.|In one quarter it averages 10 km. In four quarters it averages 40 km. Therefore the trip average is 40 km/h.
A clock reading of 1 hour 15 minutes is 1.25 hours. Writing 1.15 hours would mean one hour and just nine minutes.
A cyclist travels 12 km at 18 km/h. How many minutes does the trip take?
At 18 km/h, every 6 km uses a third of an hour. Two lots of 6 km use two thirds of an hour, or 40 minutes.

Whose movement closes the gap?
Imagine walking at 5 km/h behind a friend walking at 4 km/h in the same direction. Each hour you gain just 1 km. Turn the friend around to walk towards you and each hour the separation shrinks by 9 km. The change in the gap is called relative speed.
Now give both travellers a length. Two trains have finished passing only when their last coaches have cleared each other. From the instant their fronts meet until their backs separate, their relative motion must cover both train lengths. The same idea applies to a boat, except that the moving water carries the boat along or pushes against it.
Two trains of lengths 180 m and 120 m travel in the same direction at 72 and 54 km/h. How long does a complete overtake take from the first overlap?
Picture the slower train as stationary. The faster train gains 72 − 54 = 18 km each hour. Multiply by 5/18 to get 5 m every second.|The faster train’s front first has to travel 120 m past the slower train. Its own rear is another 180 m behind it. Total relative distance is 300 m.|At 5 m per second it needs 300 ÷ 5 = 60 seconds. If they moved towards each other, the same distance would be crossed much faster.
Subtracting the speeds and subtracting the lengths are separate decisions. For a complete overtake you subtract speeds but add lengths.
A boat travels at 12 km/h in still water. The current is 3 km/h. How long does an 18 km upstream journey take?
The current slows the boat to 12 − 3 = 9 km/h relative to the bank. Covering 18 km therefore takes two hours.

What can each worker finish in one day?
If a painter finishes one room in four days, picture the room divided into four equal areas. Each day the painter covers one quarter. Another painter who needs eight days covers one eighth daily. Working together they finish two eighths plus one eighth, or three eighths per day.
You may replace the room with any convenient number of units. Eight units work here because both four and eight divide it exactly. Choosing a common multiple removes fractions without changing the size of the job. A worker who undoes progress, like a leaking pipe, takes units away.
Two taps fill a tank in 6 hours and 8 hours. An open drain empties a full tank in 12 hours. If all three run at constant rates, when will the empty tank fill?
Choose a tank of 24 units. The first tap supplies 24/6 = 4 units an hour. The second supplies 24/8 = 3 units.|The drain takes away 24/12 = 2 units each hour. In one hour the tank gains 4 + 3 − 2 = 5 units.|After four hours it has gained 20 units. The final 4 units need 4/5 of an hour. Multiply 4/5 by 60 to get 48 minutes. Total time is 4 hours 48 minutes.
A result of 4.8 hours means 4 hours plus eight tenths of an hour. There are only 60 minutes in one hour, so the decimal must be converted.
One worker takes 9 days and a second takes 18 days. After working together for 4 days, how much is left?
Use 18 units. The workers finish 2 + 1 = 3 units each day. Four days finish 12, leaving 6 of the 18 units, or one third.

Why the same operation goes on both sides
A sealed packet holds an unknown number of sweets. Instead of drawing the packet every time, write x. Three identical packets contain x + x + x sweets. We shorten this to 3x. The letter stands for one fixed value throughout the problem.
An equals sign says that both sides have the same value. If two plates of a scale balance, taking five grams from both plates preserves the balance. Likewise, when you subtract 5 from both sides of an equation, the value of x that made the statement true still works.
A taxi charges ₹40 to start and ₹12 per kilometre. Another taxi charges ₹70 to start and ₹9 per kilometre. At what distance do they cost the same?
Let x be the kilometres travelled. The prices are 40 + 12x and 70 + 9x. Set them equal because we want the trip where the bills match.|Subtract 9x on both sides. That leaves 40 + 3x = 70. Subtract 40 from each side to get 3x = 30. The first taxi must make up ₹30 at ₹3 per kilometre.|Divide both sides by 3 to find x = 10. Check each fare. The first costs ₹40 + ₹120 and the second ₹70 + ₹90. Both equal ₹160.
The fare is ₹160 but the question asks for kilometres. Label the unknown at the start so you know which result to choose.
Two identical boxes plus a 3 kg weight balance one such box plus a 10 kg weight. Find the weight of a box.
Remove a box from each side. One box plus 3 kg balances 10 kg. Removing 3 kg from each side leaves a 7 kg box.

Where the middle term comes from
Draw a square of side 12 and split each edge into lengths 10 and 2. The square now contains a large square of area 100, a tiny one of area 4, and two rectangles each measuring 10 by 2. Adding all four areas gives 144.
Replace 10 with a and 2 with b. Each rectangle has area ab and there are two rectangles, so together they account for 2ab. This picture explains why (a + b)² expands to a² + 2ab + b². The same reasoning works by multiplying every term in the first bracket by every term in the second.
Two positive numbers have sum 17 and product 60. Find the positive difference between them without first solving for either number.
Let a be the larger number. Squaring the sum gives a² + 2ab + b². Squaring the difference gives a² − 2ab + b².|The first expression contains 2ab more than the two squares and the second contains 2ab less. They differ by 4ab. So (a − b)² = 17² − 4 × 60.|Calculate 289 − 240 = 49. The positive difference is √49 = 7. Checking with 12 and 5 confirms all three facts.
Squaring a difference does not give a² − b². Test 5 and 2. The square of their difference is 9, while the difference of their squares is 21.
If the sum of two numbers is 13 and the sum of their squares is 89, find their product.
The square of 13 is 169. Removing 89 leaves the two matching rectangles, 2ab = 80. One rectangle is 40, the required product.

Which factors can leave a square root?
A square of area 2 has a side longer than 1 but shorter than 2. We call that exact length √2. Its decimal digits continue without a repeating block. Keeping the root sign lets you calculate exactly instead of rounding to 1.41 too early.
When you see √18, look for a square hidden inside it. Since 18 = 9 × 2, its root is √9 × √2, or 3√2. You can check by multiplying 3√2 by itself. The two threes give 9, and the two copies of √2 give 2, making 18.
A rectangle has sides √48 cm and √27 cm. Find its perimeter and its area in exact form.
Use 48 = 16 × 3, so √48 = 4√3. Similarly, 27 = 9 × 3 gives √27 = 3√3. The two lengths now use the same root.|For the boundary add the adjacent sides and double. Four copies plus three copies make seven copies of √3. Doubling gives 14√3 cm.|For the area multiply the sides. The numbers outside give 4 × 3 = 12 and √3 × √3 = 3. The area is 36 cm².
In addition you may combine like roots only. In multiplication two identical square roots give the value under the root. Mixing those rules loses a factor.
Simplify √75 + √12 − √3. Why can the last term be combined with the first two?
The first root becomes 5√3 and the second 2√3. The last is one copy of √3. Count 5 + 2 − 1 = 6 copies, giving 6√3.
`)
teach(21,`
Turn a rule into a picture
Imagine a map drawn on squared paper. The two main lines meet at the origin, written (0, 0). The first number of a point tells you how far to move horizontally. The second tells you how far to move vertically. For (−2, 3), walk two squares left and three up.
An equation such as y = 2x + 1 gives a height for every horizontal position. As x increases by 1, the height increases by 2. This constant change is the slope. Try moving the slider one step at a time. At x = 0 the height is 1. That starting height is called the y-intercept.
One line follows y = 3x − 2 and another follows y = x + 4. Where do the lines cross?
At a crossing both lines have the same height at the same horizontal position. Equate their heights, 3x − 2 = x + 4.|Remove x from each side and add 2 to both. This gives 2x = 6, so x = 3. You now know how far to go right.|Use the simpler rule to get y = 3 + 4 = 7. Check the other line gives 3 × 3 − 2 = 7. The intersection is (3, 7).
A point may satisfy just one equation. For a crossing it must work in both. Substituting the coordinates in each equation is a quick way to check an option.
A straight line passes through (0, 5) and (2, 1). What is its slope and where is it at x = 3?
Two steps right take you down four units. The slope is −4/2 = −2. One further step right drops the height from 1 to −1, so the next point is (3, −1).

Which angles go together?
Imagine rotating a pencil around one end. A quarter turn is a right angle of 90°. Half a turn makes a straight angle of 180°. Two adjacent angles filling a straight line must therefore add to 180°, even if one is much smaller than the other.
Tear the three corners off a paper triangle and place the tips together side by side. They form a straight line. This gives you a way to remember the total of 180°. In a right triangle the 90° corner already uses half that total, so the other two angles must share the remaining 90°.
A triangle has an exterior angle of 126° at C. The interior angle at A is twice the interior angle at B. Find all three inside angles.
Extend one side at C. The inside and outside angles form a straight line, so the inside angle at C is 180° − 126° = 54°.|The two remaining corners share 126°. Give B one share and A two shares. The three equal shares together are 126°, so each share is 42°.|B is 42°, A is 84° and C is 54°. Check both facts. Their sum is 180° and the two angles away from C add to its exterior angle.
A triangle drawing may be tilted. The base can be any chosen side. A height must meet that side or its extension at a right angle, even if the height falls outside the triangle.
An isosceles triangle has a base angle of 35°. What is the angle between its two equal sides?
The two base angles are both 35°. Together they use 70°. The remaining angle is 180° − 70° = 110°.

Which point solves the real problem?
Imagine three villages at the corners of a triangle. A tower that must be equally far from the three villages belongs at the circumcentre. A point equally far from two villages lies on the line cutting their joining segment in half at 90°. Draw that line for two pairs. Their meeting point has equal distances to all three corners.
Now imagine a triangular park with fences along its sides. A circular fountain touching all three fences needs equal perpendicular distances to the sides. Bisect two corner angles to find the incentre. For a cardboard triangle balancing on a pencil, use the centroid instead. The relevant distance or physical property changes the construction.
A triangular field has perpendicular sides 6 m and 8 m. How far from each corner should an equally distant sprinkler stand? Where is its centre?
The third side lies opposite the right angle. Its square is 6² + 8² = 36 + 64 = 100, making it 10 m long.|A right triangle fits in a circle with its longest side as diameter. The midpoint of that side is the centre, so the radius is 5 m.|Check with a sketch on squared paper. From the right-angle corner the midpoint is 3 m across and 4 m up. Its distance is √(3² + 4²) = 5 m, just like the other two.
A perpendicular bisector starts at the midpoint of a side. An altitude passes through the opposite corner. For an uneven triangle they usually follow different lines.
Where is the orthocentre of a right triangle? Why?
Each of the two short sides is already perpendicular to the other. Two altitudes therefore run along those sides and meet at the right-angle corner.

What changes when you enlarge a shape?
Imagine photocopying a triangle with every length doubled. A 3 cm edge becomes 6 cm and a 5 cm edge becomes 10 cm. Each corner opens by the same angle as before. The triangles are similar because one enlargement works for every corresponding length.
The perimeter doubles because it adds lengths. Area changes twice, once along the base and once along the height. Doubling each makes the area four times as large. If the triangles also have the same size, they are congruent. You could turn one over and lay it exactly on the other.
A tree and a 1.5 m stick cast shadows 12 m and 2 m long at the same moment on level ground. Both stand upright. How tall is the tree?
Sketch a right triangle for each object. The sunlight meets the ground at the same angle, and both objects make a right angle with the ground. The triangles have two matching angles.|Match shadow with shadow. The tree’s shadow is 12 ÷ 2 = 6 times the stick’s shadow. Every matching length has that scale factor.|Multiply the stick height by 6. The tree is 9 m tall. Check that both height-to-shadow fractions simplify to 3/4.
Always list corresponding corners in the same order. If a drawing has been rotated, the sides in matching positions on the page might face different angles.
An enlargement increases every edge by 50%. By what percentage does the area increase?
A length of 100 becomes 150, a scale factor of 1.5. Area scales by 1.5² = 2.25, so the new area is 225% of the original. The increase is 125%.

What makes a chord shorter?
Think of a round table. A straight strip of tape joining any two points on its edge is a chord. The longest strip passes through the centre. Slide the strip towards the edge while keeping it parallel and its endpoints on the circle. It becomes shorter on both ends.
Draw radii to the two ends of a chord. They are the same length, so the triangle they form is isosceles. Dropping a perpendicular from the centre splits this triangle into two matching right triangles. This gives you half the chord, the centre-to-chord distance and the radius as three related lengths.
Two parallel chords of lengths 16 cm and 12 cm lie on opposite sides of the centre of a circle of radius 10 cm. What is the gap between them?
For the longer chord the half-length is 8. Its distance from the centre is √(10² − 8²) = √36 = 6 cm.|For the shorter chord the half-length is 6. Its distance is √(100 − 36) = 8 cm. Notice how the shorter chord sits farther out.|Picture a path from the first chord to the centre and then to the other chord. Opposite sides require both distances, so the gap is 6 + 8 = 14 cm.
If both chords were on the same side, you would only travel from 6 cm out to 8 cm out. The gap would be 2 cm. Look for the words describing their positions.
A circle has radius 17 cm. A chord is 8 cm from its centre. How long is the whole chord?
Half the chord is √(17² − 8²) = √225 = 15 cm. The two matching halves make the full chord 30 cm.

Why a radius meets a tangent at a right angle
Rest a coin on a straight ruler so that the ruler just touches its edge. The edge of the ruler represents a tangent. The shortest path from the coin’s centre to the ruler ends exactly at that contact point. A shortest path from a point to a straight line meets it at 90°.
Now draw two tangents from the same outside point. Join that point to the centre and draw both contact radii. You have two right triangles with a shared longest side and equal radii. They match exactly, so their tangent lengths are equal. This explains a useful rule about a circle touching all sides of a quadrilateral.
A circle touches all four sides of a quadrilateral ABCD. Going around it, AB = 8 cm, BC = 11 cm and CD = 7 cm. Find DA.
At each corner, the two short tangent pieces from that corner have equal length. Imagine marking both pieces at A with the letter a. Do the same for B, C and D.|The lengths AB and CD together contain a, b, c and d once each. The other pair BC and DA contain exactly those same pieces. Their sums must match.|Compute 8 + 7 = 11 + DA. Subtract 11 to get DA = 4 cm. Both opposite sums are now 15 cm.
Equality applies to the two tangent segments from a single outside point. It does not imply that every side touching the circle has the same length.
From P, tangents touch a circle at A and B. If PA = 9 cm and AB = 10 cm, what is the perimeter of triangle PAB?
From the same point P, PB equals PA, so it also measures 9 cm. Add the three sides, 9 + 9 + 10 = 28 cm.

Boundary or inside?
To fence a field, walk around its edge and add the distances. This is perimeter, measured in metres. To cover the field with grass, count how many squares of side one metre fit inside. This is area, measured in square metres. One square metre is written 1 m².
A slanted parallelogram can be cut at one end and the triangular piece moved to the other end. The result is a rectangle with the original base and perpendicular height. Nothing was added, so the area is still base times height. A diagonal splits a parallelogram into two matching triangles. This explains the half in the triangle formula.
A rectangular garden 30 m long and 20 m wide has a 2 m wide path running inside all four edges. What is the area of the path?
Picture the two short ends taking 2 m each from the original length. The inner rectangle is 30 − 4 = 26 m long. Similarly its width is 20 − 4 = 16 m.|The entire garden covers 30 × 20 = 600 m². The planted centre covers 26 × 16 = 416 m².|The path occupies everything left after removing the centre. It covers 600 − 416 = 184 m².
Multiplying the full perimeter by the path width counts each corner twice. Subtracting the inner area avoids that overlap. For a path outside the field, increase both dimensions instead.
Two squares each have side 5 cm. Join them along a full side. What are the new area and perimeter?
The rectangle measures 10 by 5. Area is 50 cm². Perimeter is 10 + 5 + 10 + 5 = 30 cm. The joined sides are inside and no longer part of the boundary.

How much of a full turn?
A bicycle wheel travels one full rim length in one turn without slipping. The length around the rim is called circumference. For any circle, circumference divided by diameter gives the same number, π, about 3.14. The diameter is twice the radius, so one turn covers 2πr.
A sector is the region between two radii and the curved edge joining their ends. That curved edge is an arc. A 120° slice is one third of a full 360° turn. It has one third of the circle’s area and one third of the rim. Its whole boundary also contains the two straight edges.
A wheel has diameter 70 cm. How many full turns does it make over 1.1 km without slipping? Use π = 22/7.
The distance travelled and the size of the wheel must use the same units. One kilometre is 1,000 m and one metre is 100 cm. The journey is therefore 110,000 cm.|The wheel travels π times its diameter per turn. This is (22/7) × 70 = 220 cm, or 2.2 metres.|Divide the total distance by the distance per turn. 110,000 ÷ 220 = 500 turns. Check by multiplying 500 by 2.2 m to recover 1,100 m.
Using 70 as the radius would double the circumference and halve your answer. Label the line on a sketch. Does it go from centre to edge or right across?
A semicircular piece of wire fence must include the straight base. The radius is 7 m. How much wire is needed using π = 22/7?
The curved half has length πr = 22 m. The straight diameter adds 14 m. The full fence needs 36 m of wire.

Stack identical layers to see volume
Picture a box with a floor of 4 rows of 3 cubes. The bottom layer has 12 cubes. Stack five identical layers to get 60 cubes. If each small cube has side 1 cm, the box holds 60 cubic centimetres, written 60 cm³. A cylinder uses the same idea with circular layers.
Surface area answers a different question. If you cover a cylinder with paper, the wrapper opens into a rectangle. Its long edge goes around the circular rim, so its length is 2πr. Its other edge is the cylinder’s height. Decide how many circular ends need covering before adding their areas.
An open rectangular water tank is 2 m long, 1.5 m wide and 1 m deep. It is filled to 80% of its depth. Find the water in litres and the area of the inside surfaces touching water.
The floor area is 2 × 1.5 = 3 m². The water height is 0.8 m. Multiply to obtain 2.4 m³. A cubic metre contains 1,000 litres, so this gives 2,400 litres.|The wetted side walls unfold into a strip. Its length is the floor perimeter, 2 × (2 + 1.5) = 7 m. Its height is 0.8 m. The walls contribute 5.6 m².|Add the floor once. The total wetted area is 5.6 + 3 = 8.6 m². The water surface at the top touches air, so it is excluded.
The unit conversion is powerful. There are 100 cm along each edge of a metre cube. That makes 100 × 100 × 100 cubic centimetres, not just 100.
A cylinder has radius 2 cm. If its radius doubles but height stays fixed, how does its capacity change?
The circular base contains the square of the radius. Changing 2² to 4² changes 4 to 16. Each layer holds four times as much, so capacity quadruples.

Which height belongs to which calculation?
Imagine a tent with a pole from the centre of the floor straight up to its tip. The pole measures vertical height. The fabric from the tip down to the rim measures slant height. The pole, a radius on the floor and a straight strip of fabric form a right triangle.
Volume tells you how much fits inside. A cone holds one third as much as a cylinder of equal base and vertical height. You can test this by pouring a cone of sand into such a cylinder three times. For fabric, use the sloping surfaces instead. In a pyramid each side face is a triangle, so you can add the areas of the individual faces.
A right square pyramid has a base edge of 10 cm and a vertical height of 12 cm. Find the area of the four sloping faces and the volume.
Draw a line from the floor centre to the midpoint of one side. It measures half the side, or 5 cm. The slant height of that face is √(12² + 5²) = 13 cm.|One triangular face covers ½ × 10 × 13 = 65 cm². There are four equal faces, so their total area is 260 cm².|The base covers 10 × 10 = 100 cm². Multiply by the vertical height 12 and divide by 3 to get 400 cm³.
The line to a corner is longer than the line to a side midpoint. For the height of a triangular face, use its midpoint so the line meets the edge at 90°.
A cone has diameter 12 cm and slant height 10 cm. What is its volume?
The radius is 6 cm. The vertical height is √(10² − 6²) = 8 cm. Volume is π × 6² × 8 ÷ 3 = 96π cm³.
`)
teach(31,`
Which surfaces are exposed?
Think of an orange before you cut it. Its peel covers a sphere. Cut it through the centre and each piece keeps half the peel. Each piece also gains one newly exposed circular face. Whether that face counts depends on what you need to cover.
For one solid hemisphere with radius r, the curved part measures 2πr² and the new flat face measures πr². A hollow bowl with a thin wall has an opening at the top. If you are painting just its curved inside, there is no flat circular surface to paint. Draw a small mark on every surface mentioned in the question.
A solid toy is made by placing a hemisphere of radius 3 cm on top of a cylinder of the same radius and height 5 cm. Find the exterior area, including the bottom.
The cylinder wall covers circumference times height. That gives 2 × π × 3 × 5 = 30π cm². The cylinder’s bottom remains visible and contributes 9π cm².|The dome contributes only its curved area, 2 × π × 3² = 18π cm². Its circular face touches the cylinder and is hidden.|Add the visible pieces, 30π + 9π + 18π = 57π cm². If you separated the parts, two circular faces would become visible again.
When two solids are glued together, their volumes still add if neither overlaps the other. Their exposed areas lose both copies of the joined face.
A ball is cut into two equal hemispheres. By what percentage does the total exposed area increase?
It began at 4πr² and gains two circles worth 2πr². The gain is half the original area. That is a 50% increase.

Look from one corner at a time
Imagine a ladder leaning against a wall. The ground and wall make a right angle. The ladder faces that right angle, so it is the longest side, called the hypotenuse. Now stand at the foot of the ladder. The wall is across from you, so its height is the opposite side. The ground beside you is the adjacent side.
If you look from the top instead, the two short sides exchange roles. The ladder stays the hypotenuse. Sine compares opposite with hypotenuse. Cosine compares adjacent with hypotenuse. Tangent compares opposite with adjacent. The ratios stay the same if you enlarge the whole triangle because both lengths in each fraction scale equally.
A 10 m ladder reaches a window 8 m above level ground. Find the sine, cosine and tangent of the angle between the ladder and ground.
Label the corner on the ground. The opposite side measures 8 m and the hypotenuse measures 10 m. Find the missing ground distance with Pythagoras. Its square is 100 − 64 = 36, so the distance is 6 m.|Divide lengths to get sine = 8/10 = 4/5 and cosine = 6/10 = 3/5. The metres cancel in each fraction.|Tangent is 8/6 = 4/3. Check by dividing sine by cosine. The common denominator disappears and gives 4/3 again.
Tangent may be larger than 1. Sine and cosine of an acute angle cannot exceed 1 because their denominator is the longest side.
For the angle between that same ladder and the wall at the window, what is the sine?
From the top, the 6 m ground distance is opposite. Divide by the 10 m ladder to obtain 3/5, the cosine of the original angle.

Why two squared ratios add to one
Start with a right triangle. Call the opposite side a, the adjacent side b and the hypotenuse c. The symbol θ is simply a name for the acute angle you chose. Pythagoras tells you a² + b² = c².
Divide every term by c². The right side becomes 1. The two terms on the left become (a/c)² and (b/c)². These are the squares of sine and cosine. That proves the identity and explains why it works for every right triangle. The notation sin²θ means find the sine first and square the resulting number.
For an acute angle θ, tan θ = 3/4. Find the value of (1 − sin²θ) divided by cos θ.
Think of the tangent as a ratio of lengths. Choose opposite 3 and adjacent 4. Their squares total 25, so the hypotenuse is 5. The cosine is 4/5.|The identity says that the amount missing from sin²θ to reach 1 is cos²θ. Replace the entire numerator with cos²θ.|Divide cos²θ by cos θ. One copy remains, so the answer is 4/5. Check numerically. One minus 9/25 is 16/25, and dividing that by 4/5 gives 4/5.
Sine of twice an angle and the square of sine are different. For 30°, the square of its sine is ¼, while sine of 60° is √3/2.
If cosine of an acute angle is 12/13, what is the sine of its complementary angle?
Complementary angles add to 90°. Switching corners turns the old adjacent side into the opposite side and keeps the hypotenuse, giving 12/13.

Build the triangle before choosing a ratio
At the top of a lighthouse, imagine a level line running out over the sea. The angle down from that line to a boat is the angle of depression. At the boat the angle up from the sea surface is the angle of elevation. The two level lines are parallel, so the line of sight makes equal angles with them.
The important distances are the horizontal gap, the vertical difference and the sloping sight line. If you have the horizontal gap and need the rise, tangent connects those two directly. If the length supplied is a stretched cable running up to the top, that length is the hypotenuse. Use sine for the vertical part.
From the top of a 30 m lighthouse, two boats on the same side in a straight line with the base have angles of depression of 45° and 30°. How far apart are they?
Sketch two lines coming down from one point to level water. The steeper line ends nearer the tower. Both triangles use the same vertical side of 30 m.|For the near boat, tan 45° = 30 divided by its distance. Since tan 45° is 1, it is 30 m away. For the far boat tan 30° = 1/√3, so it is 30√3 m away.|Both distances start at the tower and point the same way. Subtract to get 30(√3 − 1) m, approximately 22 m.
If the boats were directly opposite each other with the lighthouse between them, you would add both distances. Draw the base and both positions before deciding.
A 20 m kite string makes a 30° angle with the ground. The hand holding it is 1 m high. Assume the string is straight. How high is the kite?
The string is the hypotenuse. The rise from the hand is 20 × sin 30° = 10 m. Add the hand’s height to get 11 m above the ground.

Which total does the chart describe?
Read the title, unit and labels before comparing numbers. A bar reaching 6 on an axis marked in thousands represents 6,000. In an ordinary bar chart the categories can be separate, such as shops or months. The height of each bar gives its value.
A pie chart answers a different question. It tells you how the whole is shared. Since the full circle is 360°, a quarter takes 90°. To get a count, divide a slice’s angle by 360 and multiply by that chart’s total. Two equal slices in different charts can represent different numbers of people.
In 2025 a library issued 2,400 books. The science slice measured 90°. In 2026 it issued 3,600 books and science measured 72°. Did the number of science books issued rise or fall, and by how much in percent?
In 2025 the science share was 90/360 = ¼. Multiply 2,400 by ¼ to get 600 books.|In 2026 the share was 72/360 = ⅕. A fifth of 3,600 is 720. Though the slice got smaller, the count grew by 120.|Use 600 as the starting value. Divide 120 by 600 to obtain 0.2, or a 20% increase.
A change from 25% to 20% is a fall of five percentage points in share. It tells you nothing definite about the change in count until you know both totals.
A store sells 40 more items on Tuesday than on Monday. Monday’s bar shows 160. What percentage of the two-day total was sold on Tuesday?
Tuesday has 200 items. Both days total 360. Divide 200 by 360 and multiply by 100 for about 55.56%.

Why a wider bar changes the meaning of height
Suppose you time the journeys of people coming to class. Many times differ slightly, so listing each time makes the pattern hard to see. Group them into intervals. The number in an interval is its frequency. An interval written [10, 20) includes 10 but stops just before 20.
If one group covers ten minutes and another covers twenty, the second has twice as much width. To compare how crowded the groups are per minute, spread each count over its width. The result is frequency density. A bar’s width times this height returns its original frequency. This makes the area represent the number of observations.
A histogram shows 12 journeys lasting 0 to under 10 minutes and 18 journeys lasting 10 to under 30 minutes. Which bar is taller, and which group contains more journeys?
The first interval has width 10. Divide 12 by 10 to get a density of 1.2 journeys per minute of interval width.|The second interval has width 30 − 10 = 20. Divide 18 by 20 to get 0.9. So the first bar is taller.|Compare the actual counts again. The second bar contains 18 journeys against 12. Its greater width gives it the larger area even though it is shorter.
To place the point of a frequency polygon, use the midpoint of the interval. For 10 to 30 that means (10 + 30)/2 = 20, not the width divided by two.
A density histogram has a bar from 30 to 45 with height 2.4. How many observations are in that interval?
Its width is 45 − 30 = 15. Area equals frequency, so 15 × 2.4 gives 36 observations.

What does a typical value leave out?
Suppose five delivery times are 9, 10, 10, 11 and 60 minutes. Their total is 100, so the mean is 20. Yet four of the five deliveries took about ten minutes. The unusually slow delivery pulled the mean upwards. The middle time, or median, is 10. The most frequent time, or mode, is also 10.
We also need to know how tightly the values cluster. For population standard deviation, take every value’s difference from the mean. These differences would cancel if you simply added them. Squaring makes every contribution non-negative. Average the squares and then take the square root to return to the original units.
Team A scores 8, 10 and 12. Team B scores 5, 10 and 15. Which team is more consistent? Treat each list as a complete population.
Both totals are 30, so both means are 10. The means alone cannot choose the more consistent team.|Team A’s differences are −2, 0 and 2. Their squares add to 8. Divide by 3 and take the square root to get a standard deviation of about 1.63.|Team B’s differences are −5, 0 and 5. Their squares add to 50. Its standard deviation is √(50/3), about 4.08. Team A has the smaller spread.
When the question asks for variance, stop before the square root. If it specifies a sample variance estimate, its denominator is usually the sample size minus one.
Add five marks to every score in Team A. What happens to its mean and standard deviation?
The mean rises to 15. The scores are now 13, 15 and 17. Their gaps from the mean are unchanged, so the standard deviation remains about 1.63.

Are all the outcomes equally likely?
Imagine tossing two coins, one marked A and one marked B. Each coin may land heads or tails. Write the result for A first and B second. HH, HT, TH and TT are the four equally likely possibilities for fair independent coins. One head can occur in two different ways.
For several stages, ask what changes after the first choice. With replacement, you put a selected item back and mix before the next draw, so the same choices are available again. Without replacement the total falls by one and the count of the selected type falls too. Multiply the chances along one path. Add separate paths when only one can happen.
A bag contains 4 red and 2 green balls. Two are drawn at random without replacement. What is the chance of getting one of each colour?
Take red first. That has probability 4/6. Five balls remain and two are green, so this path has probability 4/6 × 2/5 = 8/30.|Take green first instead. This has probability 2/6. Now all four reds remain among five balls, giving 2/6 × 4/5 = 8/30.|The colours can appear in either order. Add the two paths, 8/30 + 8/30 = 16/30 = 8/15.
The three descriptions two reds, one of each and two greens do not have equal chances. Count the underlying selections before dividing.
A fair die is rolled twice. What is the probability of getting at least one even result?
The only way to fail is to get two odd results. Each roll has three odd faces among six, so the failure probability is ½ × ½ = ¼. The required chance is 1 − ¼ = ¾.

Undo a chain one change at a time
Imagine a receipt showing only what you paid. A sale reduced a price by 40%, so the receipt shows the remaining 60% of an amount you cannot see. To recover the whole, first divide the receipt amount by 60 to learn what one percent was worth. Multiply by 100 to restore the original.
Dividing by 0.60 does those two operations together. The number 0.60 is called a multiplier because the shop multiplied the original price by it. If you undo a sequence, start with the last change. Label each intermediate result so you can stop at the amount the question asks for.
After a 20% discount a shop adds a 5% packing charge on the discounted price. The final bill is ₹1,260. What was the price tag and how much was the discount?
The bill includes 100 shares of discounted price plus 5 shares of packing. With 105 shares worth ₹1,260, one share is ₹12. Before packing the bill was ₹1,200.|That ₹1,200 is 80% of the price tag. Divide by 80 to get ₹15 per original share. Multiply by 100 to recover ₹1,500.|The discount was ₹1,500 − ₹1,200 = ₹300. Check by adding 5% of ₹1,200, or ₹60, after the reduction. You get ₹1,260.
Subtracting 5% of the final bill would give a charge of ₹63. The actual charge used the smaller amount before it was added.
A product costs ₹1,080 after a 10% increase followed by a 10% discount. Find the price immediately before the discount.
Only undo the last change. Divide ₹1,080 by 0.90 to get ₹1,200. The earlier increase is irrelevant because the question stops at this intermediate price.

Keep a running total of work left
When a team changes midway through a job, picture unfinished pages in a book. The total number of pages stays fixed. The number finished per day changes whenever someone joins or leaves. Draw a new row for each period during which the team stays the same.
Choose a convenient total that divides by every worker’s solo time. Convert each solo time to a daily output once. For each stage add the outputs of the workers present, multiply by the days in that stage, then subtract the finished units. In the final stage divide only the remaining work by the final daily output.
A finishes a project alone in 12 days, B in 18 and C in 36. A works alone for two days, then A and B work together for three days. C replaces A. How much longer will B and C need?
Choose 36 units. One day of work gives A 3 units, B 2 and C 1. The first two days complete 6 units, leaving 30.|For three days A and B make 5 units daily. They finish another 15. Work remaining is 30 − 15 = 15 units.|B and C now complete 2 + 1 = 3 units per day. Divide 15 by 3 for five more days. Total elapsed time is ten days.
Replacing A means A has left. Adding C to both workers would give six units per day, twice the true final rate.
A can finish a wall in 6 days and B in 9. A starts alone. After 2 days B joins. How many more days will it take?
Use 18 units. A completes 6 in the first two days, leaving 12. Together they work at 3 + 2 = 5 units per day. They need 12/5 = 2.4 additional working days.
`)
coach('dest1','Build a rhythm before building speed',
'Start with a short line you can see clearly. Place the index fingers of your left and right hands on F and J. Their raised marks help you return to the keyboard without looking down. Read a group of two or three words, type it, then move your eyes to the next group.',
'First train accuracy with a one-minute passage. Compare your copy with its source and mark the first place they differ. An extra space shifts every later character by one position. Correct that first difference before deciding how many other mistakes you made. Once you can copy steadily, increase the practice duration.',
'Copy this sentence exactly, including punctuation. The train left at 7:05 am, on time.',
['Read it as three short groups. The train left / at 7:05 am, / on time. The slashes here mark pauses and are not part of the passage.','Notice the capital T, the colon between 7 and 05, and the comma immediately after am. Place one space after the comma.','Compare your typed line from the beginning. If you see 7:5, restore the missing zero. Check the full stop before moving on.'],
'Trying to recover lost time by rushing often creates more corrections. Measure how many characters you reproduce accurately over a whole minute.',
'You copied 610 characters in five minutes. How close are you to the pace for 2,000 characters in fifteen minutes?',
'Your pace is 610 ÷ 5 = 122 characters per minute. At this pace you would type 1,830 characters in fifteen minutes. The gap is 170 characters over the full passage, or roughly 12 extra per minute. This is a training estimate.')
})()
// MORE
