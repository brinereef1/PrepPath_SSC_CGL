;(()=>{
 function sequence(prefix,start,body){
 body.trim().split(/\n\s*\n/).forEach((block,index)=>{
 const [title,explain,items]=block.split('\n')
 bridge(prefix+(start+index),title,explain,items.split('|'))
 })
 }
 sequence('stat',1,`
When a number is actually a label
Picture a register with one row per pupil. Each column holds a variable, something that can differ from one pupil to another. Class section and home language name groups. These are qualitative variables. Age and height tell us how much or how many, so they are quantitative. A roll number looks numerical, yet averaging roll numbers tells us nothing about a typical pupil. It acts as a name.
Which column in a parcel register contains a quantitative measurement?|Weight in grams|PIN code|Courier name|Tracking ID|Weight tells how heavy a parcel is. Even a PIN code made of digits is a label for an area.

How to read a running count backwards
Suppose a shop sold 8 books by noon, 13 by 2 pm and 21 by closing. The word by signals a cumulative total. All the earlier sales are already included in each later total. To isolate sales between noon and 2 pm, remove the first 8 from 13. That leaves 5. A less-than cumulative graph works in exactly this way. Its final height is the full count.
A graph shows 17 students scored below 40 and 29 scored below 60. How many scored at least 40 but below 60?|12|46|17|29|The larger total includes the first 17. Subtract 17 from 29, keeping scores exactly equal to 40 in the result.

Locate the middle inside a group
When only grouped marks are available, you cannot see the exact middle score. Imagine 40 pupils standing in increasing score order. The halfway count is 20. If 17 scored below 50 and 12 scored from 50 to under 60, move three places into that group. That takes you 3/12 of its way across. Assuming marks are spread evenly, travel the same fraction of its ten-mark width, giving an estimate of 52.5.
Among 50 observations, 20 fall below 30 and 10 fall from 30 to under 40. Estimate the grouped median.|35|30|25|40|Half the count is 25. Move 5 of 10 positions into the class, so add half of its width to 30.

Distinguish a rank from the value there
Think of a queue sorted from shortest to tallest. A percentile locates a point along this queue. Its value is the height found there. If the 80th percentile is 168 cm, 80 describes the relative position and 168 cm describes the measurement. Repeated heights can bunch many people at a single cut point, so the share strictly below it can differ from the label.
A report gives the third quartile of waiting times as 18 minutes. What does 18 measure?|The waiting time at the 75th percentile|The number of customers|The percentage who waited|The mean waiting time|Quartile three marks three quarters of the way through the ordered data. The value there retains the original unit, minutes.

Why distance signs disappear
Two buses reach a stop three minutes early and three minutes late. Their signed errors, −3 and +3, average to zero. Yet neither bus was on time. The vertical bars in |−3| ask for distance from zero, giving 3. Averaging these distances shows a typical miss of three minutes. Always identify the reference value first. For deviation about the median, measure every gap from the median.
Three parcels weigh 7, 8 and 12 kg. What is the mean absolute deviation about their median?|5/3 kg|0 kg|5 kg|4/3 kg|The median is 8. The distances 1, 0 and 4 total 5. Include the zero distance in the count of three parcels.

How a change of unit affects variance
If you convert every distance from metres to centimetres, the mean also becomes 100 times as large. Every gap from that mean grows by 100. Squaring a gap multiplies it by 100 × 100, so variance grows by 10,000. Taking a square root brings the standard deviation back to the ordinary factor of 100. Adding a fixed amount to every observation shifts the mean by that same amount and leaves the gaps unchanged.
A test score X has variance 9. A new marking scale gives 2X + 5. What is its variance?|36|23|18|41|The five extra marks move the entire group together. Doubling each gap multiplies squared gaps by four, giving 4 × 9.

Read the small number beside a moment
Imagine four test scores. When you see m₂, square each score first and only then take the average. By contrast, m₁² asks you to average first and square the single result. These operations usually differ. The symbol μ, pronounced mu, signals a central moment here. For μ₂, subtract the mean from every score before squaring. This measures spread around the centre instead of size measured from zero.
Two equally weighted readings are 2 and 6. What is the difference between the second raw moment and the square of the mean?|4|20|16|8|The mean of the squares is (4 + 36)/2 = 20. The squared mean is 4² = 16. The difference is 4.

Why cubes and fourth powers tell different stories
The symbol σ, pronounced sigma, means standard deviation. To standardise a value, subtract the mean and divide by σ. The result counts how many standard deviations above or below average it sits. A value three standard deviations below average becomes −3. Cubing it gives −27, preserving direction. Its fourth power is +81, the same as for +3. Fourth powers make distant observations count heavily from either side.
A measurement is 14 in a group with mean 20 and standard deviation 3. What is its standardised value?|−2|2|−6|−8|It lies six units below the mean. Each standard deviation covers three units, so the location is two standard deviations below average.

What covariance is counting
Pair the observations carefully. For each person, compare their study time with the mean study time and their mark with the mean mark. Multiply those two signed gaps. Two above-average values or two below-average values give a positive product. Opposite signs give a negative product. Averaging those products over the whole population gives covariance. Dividing by both standard deviations removes the original units so different pairs of measurements can be compared.
A runner trains two hours above the group mean and finishes three minutes below the mean time. What product does that pair contribute before averaging?|−6|6|−1|5|The signed gaps are +2 hours and −3 minutes. Their product is −6. A faster runner can have a lower finishing time.

Read the symbols in a rank calculation
Imagine writing two judges’ rankings beside each competitor’s name. The letter d records the difference between those two positions for one person. The sign tells which judge ranked them higher. Square each difference so a rise and a fall cannot cancel. The symbol Σ means add the listed terms. Thus Σd² asks for a sum of individual squares. The letter n counts competitors, even if there are twice as many ranking entries.
Three names have ranks 1, 2, 3 on one list and 3, 1, 2 on another in the same name order. What is Σd²?|6|0|4|9|The differences are −2, 1 and 1. Square separately and add 4 + 1 + 1 = 6.

The gap between a forecast and reality
A fitted line gives a predicted value for each input. On a scatter diagram the actual point may be above or below that line. The vertical gap with its sign is called the residual. Calculate actual value minus prediction. A positive result means the outcome was larger than forecast. Least squares chooses a line by making the sum of all squared vertical gaps as small as possible, giving large misses extra weight.
An estimated delivery time is 5 + 3d minutes for d kilometres. A 4 km delivery actually took 15 minutes. Find the residual.|−2 minutes|2 minutes|17 minutes|−7 minutes|The forecast is 5 + 3 × 4 = 17 minutes. The delivery took two minutes less. Actual minus forecast is 15 − 17.
`)
sequence('stat',12,`
Which part of the relationship remains?
On hot days, more people buy cold drinks and use fans. Temperature can explain some of their shared movement. In rXY.Z, the two letters before the dot identify what to compare, and Z names the influence adjusted for. Predict each series from temperature first. Subtract each prediction from its actual value, then correlate the two lists of leftover gaps. This isolates their remaining straight-line association.
A model with an intercept explains 49% of the variation in demand. What proportion remains unexplained?|51%|7%|49%|70%|All variation accounts for 100%. Subtract the explained 49%. Taking a square root would give the multiple correlation instead.

Three meanings of either
Draw two crossing circles. Place a person in the overlap if they belong to both groups. In probability, A or B normally includes the overlap. Adding both totals counts the middle twice, so remove it once. Exactly one means the middle should disappear entirely, so subtract it twice from the sum. Neither means the area outside both circles. Start with the whole group and remove everyone inside either circle.
Of 50 visitors, 22 saw the gallery, 20 saw the garden and 8 saw both. How many saw neither?|16|8|24|34|There are 22 + 20 − 8 = 34 distinct visitors inside the circles. The remaining 50 − 34 = 16 visited neither.

Read a conditional probability from the right
The vertical line in P(A given B), often written P(A │ B), means that B has already happened. Picture crossing out every record where B is false. Count how many surviving rows also satisfy A, and divide by the total surviving rows. If no row survives, the fraction has zero below the line. The usual conditional probability is then undefined rather than zero.
Of 12 left-handed pupils, 9 play chess. Of 30 chess players, 9 are left-handed. What fraction of chess players are left-handed?|3/10|3/4|2/5|9/42|Keep the 30 chess players. Nine also meet the left-handed condition, giving 9/30. Dividing by 12 reverses the condition.

Why the starting mix matters
A prior is a starting probability before seeing a clue. A posterior is the chance after the clue is known. Imagine two roads sending traffic into a junction. A quieter road might have a higher proportion of buses, while the busier road still supplies more buses overall. Multiply traffic on each road by its bus share. Then compare the numbers of buses reaching the junction.
West sends 300 vehicles and east sends 100. Ten percent from west and 20% from east are buses. A randomly chosen bus came from west with what chance?|60%|10%|75%|33⅓%|West supplies 30 buses and east supplies 20. Among the 50 buses the western share is 30/50.

A running probability includes its endpoint
The capital X stands for an unknown outcome, such as the number of messages received. The small x is a specific threshold. F(3) means the combined probability of receiving 0, 1, 2 or 3 messages. To isolate exactly three, subtract F(2). The lower outcomes cancel. This shortcut works here because a message count jumps between whole numbers and cannot take values between 2 and 3.
X counts daily orders. If F(6) = 0.82 and F(5) = 0.55, what is the probability of exactly six orders?|0.27|0.18|0.55|0.82|Remove the probability of five or fewer orders from that of six or fewer. The remaining probability is 0.82 − 0.55 = 0.27.

A shortcut for two yes-or-no results
Let X equal 1 for a customer who pays by card and 0 otherwise. Let Y equal 1 for a customer who asks for a receipt and 0 otherwise. The product XY equals 1 only if both answers are yes. Consequently its average E(XY) is the probability of both events. Covariance subtracts the product of the separate probabilities from this actual overlap. A positive difference means the overlap exceeds the independent prediction.
Half of customers pay by card and 40% request a receipt. Thirty percent do both. What is the covariance of the two yes-or-no indicators?|0.10|0.20|0.30|0.90|The independent overlap would be 0.5 × 0.4 = 0.20. Subtract this from the observed 0.30.

Count the possible positions of a success
In three independent attempts, a single success could come first, second or third. This is what C(3,1) counts. With exactly two successes, choose which attempt failed instead. Again there are three possible arrangements. The symbol k! in count formulas means multiply the integers from 1 to k, so 3! is 6. The convention 0! = 1 lets a formula count one arrangement when nothing is chosen.
Three independent machines each pass inspection with probability 0.8. Find the chance exactly two pass.|0.384|0.128|0.512|0.096|One specific order has chance 0.8 × 0.8 × 0.2 = 0.128. Any one of three machines can be the failure, so multiply by three.

Translate a waiting time into a count
Waiting longer than ten minutes for the next call means zero calls arrive during those ten minutes. That is why the Poisson formula for zero arrivals also solves an exponential waiting question. First match time units. At six calls an hour, ten minutes is one sixth of an hour. The expected count is one. The zero-arrival chance is exp(−1), another way to write 1/e, approximately 0.368.
Buses follow a Poisson model averaging three arrivals per hour. Given e⁻¹ ≈ 0.368, what is the chance of at least one bus within 20 minutes?|0.632|0.368|0.333|0.950|The expected count in one third of an hour is one. Subtract the chance of no buses from 1.

A missed group differs from a missed reply
Before a survey starts, the list used to select people is called a sampling frame. If a town uses a landline directory, households with only mobile phones are missing from the frame. This is a coverage problem. If someone is on the list and selected but declines, that is nonresponse. Both can distort estimates if missing people differ systematically from those who take part.
A survey of all staff uses a list prepared before 35 new workers joined. Every listed worker responds. What problem remains?|Undercoverage|Refusal to answer|A calculation error|A wrong measurement unit|The new workers had no opportunity to respond. Complete participation among listed staff cannot repair an incomplete list.

Why every tenth name may miss a group
A systematic sample walks through a list using a fixed gap. Imagine a roster arranged in teams of five with the supervisor listed first every time. Starting at position 1 and taking every fifth name selects only supervisors. A random start gives everyone a chance but one particular sample can still be unrepresentative. Randomising list order can break the match between the selection gap and the repeated pattern.
A register repeats the order morning, afternoon, evening. Starting at position 2, which shifts appear if every third name is selected?|Afternoon only|Morning only|All three equally|Morning and evening only|The positions are 2, 5, 8 and so on. Each is the second slot in its group of three.

Why a larger sample gives diminishing returns
A standard deviation describes variation among individual observations. A standard error describes variation among estimates from repeated samples. If an independent sample has size n, the standard error of its average is the individual standard deviation divided by √n. The square root matters. Nine times the observations make the divisor three times larger, reducing the standard error to a third. Repeatedly asking a biased question still leaves that bias.
Independent delivery times have standard deviation 15 minutes. What is the standard error of the mean for 25 deliveries?|3 minutes|0.6 minutes|5 minutes|75 minutes|The square root of 25 is 5. Divide the individual standard deviation of 15 by 5.
`)
sequence('stat',23,`
A recipe and its result
An estimator is a rule, such as divide the number of red beads drawn by the total number drawn. An estimate is the result from one draw, say 7/10. To judge a rule, imagine applying it to many fresh samples. Bias describes whether those results centre on the truth. Variance describes how much the results move around their own centre. Both contribute to the size of typical errors.
A scale always displays 2 kg below the true weight. If there is no random variation, what is its mean squared error?|4 kg²|2 kg²|0 kg²|−4 kg²|Every error is −2 kg. Each square is 4 kg². Their average is also 4 kg².

How observed outcomes favour one model
A Bernoulli trial is one attempt with two outcomes, usually coded 1 for success and 0 for failure. With independent attempts and constant success chance p, a success contributes a factor p to the likelihood. A failure contributes 1 − p. Multiply these factors for the exact sequence you saw. Comparing candidate values of p means keeping the data fixed and asking which candidate gives the sequence more support.
Two independent attempts both succeed. Which proposed constant success chance gives this exact outcome the greatest likelihood?|0.9|0.2|0.5|0.7|Multiply each candidate by itself. The likelihood at 0.9 is 0.81, larger than 0.04, 0.25 or 0.49.

Which results count against the claim?
Imagine a machine intended to fill 500 grams per packet. If you investigate underfilling only, unusually small averages count against the baseline. That is a lower-tailed test. If overweight packets also matter, both ends count, making the test two-tailed. Pick the direction before collecting the evidence. Reject the baseline when the chosen test gives a p-value at or below the significance level. Otherwise the evidence is insufficient to reject it.
A team investigates whether mean waiting time has dropped below 12 minutes. Which alternative matches the question?|μ < 12|μ > 12|μ = 12|μ ≠ 12|The letter μ means the population mean. A drop puts that mean below 12, so only the lower side supports the stated alternative.

Why a sample loses a degree of freedom
Suppose three values average 10. Once you know that the first two are 8 and 9, the third must be 13 because the total is fixed at 30. Only two entries are free to vary when the mean is fixed. This explains the n − 1 degrees of freedom when estimating spread around a sample mean. The t multiplier allows for uncertainty introduced by estimating that spread from the same sample.
A sample mean is 36, its standard error is 2 and the required t multiplier is 2.5. Which interval results?|31 to 41|34 to 38|33.5 to 38.5|26 to 46|The margin is 2.5 × 2 = 5. Subtract and add this amount to 36.

Find the expected cell count
Imagine 100 customers divided by payment method and whether they shopped online. If the two categories are independent, every row should have the same payment mix as the whole group. Multiply a row count by the overall share of the desired column. This gives the row total times the column total divided by the grand total. A chi-square test adds up the scaled discrepancies between these expected counts and the actual cells.
Of 200 visitors, 80 came before lunch and 50 used a coupon. Under independence, how many early visitors would be expected to use a coupon?|20|40|50|80|The overall coupon share is 50/200 = ¼. A quarter of the 80 early visitors is 20.

Why compare two kinds of variation?
Consider three teaching methods used in different groups. Their average scores may differ slightly by chance because learners also vary within each group. One-way ANOVA compares the size of the group differences with that background variation. Each group uses one estimated mean, leaving its size minus one independent deviations. Add these across groups to get total observations minus group count. Divide each sum of squares by its own degrees of freedom before forming the F ratio.
Five classes have six observations each. Their combined within-class sum of squares is 100. Find the within-class mean square.|4|20|5|25|There are 30 observations and 5 fitted class means. Divide 100 by 30 − 5 = 25 to get 4.

How the dates become numbers
For three equally spaced months, call the middle month 0, its predecessor −1 and its successor +1. The time labels now add to zero. Multiply each observation by its label and add the results to get Σty. The negative label subtracts the earlier observation. Divide by the sum of squared labels, here 2. You have spread the change across two monthly gaps, giving a rate per month.
With time labels −1, 0, 1 and output of 18, 30 and 26 units, what is the fitted straight-line slope per period?|4|8|12|−4|The time-weighted total is −18 + 0 + 26 = 8. The squared labels sum to 2. Divide 8 by 2.

Put the seasonal effect in or take it out
A seasonal index uses 100 for an ordinary period. An index of 75 means the season usually produces three quarters of the underlying amount. If you know underlying sales, multiply by 0.75 to predict actual seasonal sales. If you know the actual figure, divide by 0.75 to recover the underlying amount. For equally weighted seasons, averaging the indices back to 100 keeps the annual level separate from the pattern.
A shop expects 640 units before seasonal effects. The monthly seasonal index is 125. What is the predicted actual volume?|800|512|765|160|An index of 125 multiplies the baseline by 1.25. One quarter of 640 is 160. Add that to 640.

Freeze one basket before comparing prices
In price-index notation, p stands for price and q for quantity. A small 0 means the base period and 1 the comparison period. The expression Σp₁q₀ asks what the old quantities would cost at today’s prices. Compare that total with Σp₀q₀ to isolate the price change for the original basket. Paasche instead fixes today’s quantities. Fisher combines the two indices by multiplying them and taking the square root.
Last year a basket contained 2 notebooks at ₹10 each and 3 pens at ₹5 each. Prices are now ₹12 and ₹6. What is the Laspeyres price index?|120|105|140|83.33|The original basket cost ₹35. At current prices those same quantities cost ₹42. Divide 42 by 35 and multiply by 100.

Change the ruler without changing the pattern
Imagine an index showing 120 in one year and 132 in the next. The second year is 10% higher, since 12/120 = 0.10. To label the first year 100, multiply every reading by 100/120. The second becomes 110, preserving that 10% rise. When linking two index series, compare both readings for the same overlap period to find this conversion factor.
An index is 180 in the chosen new base year and 162 in an earlier year. What is the earlier year’s rebased index?|90|82|111.11|18|Divide 162 by the new reference reading of 180 and multiply by 100. A value below 100 reflects a lower level.
`)
sequence('fin',1,`
Money coming in can mean three different things
If ₹500 reaches a shop’s bank account, ask what the shop gave in return. A loan comes with a promise to repay, so it adds a liability. An owner’s contribution adds capital, the owner’s investment in the business. A fee for a completed repair adds income, which increases profit before expenses. All three increase the bank balance. Only the last is a sale of the shop’s services.
A tailor receives ₹800 for a completed alteration and ₹2,000 from the owner to buy supplies. How much service revenue arose?|₹800|₹2,000|₹2,800|₹1,200|The customer paid ₹800 for work done. The other ₹2,000 came from the owner as capital.

Read the dates on both sides of a payment
An electricity bill arrives on 8 April for power used in March. If the accounting year ends on 31 March, ask which year enjoyed the light. March used the electricity, so that year must carry the cost. At closing, the amount still owed is a liability. Paying in April clears that liability. Counting the April payment as another expense would charge the business twice for the same light.
A shop recorded ₹900 of unpaid March electricity at year end. It settles the exact bill in April. What happens in April?|Cash and the amount owed both fall|March profit rises|A second ₹900 expense arises|Cash falls and debt increases|The cost was already charged in March. Paying the bill uses cash and removes the debt.

Why drawings are added back to find profit
Capital is the owner’s stake in the business. Imagine it starts at ₹100 and the business earns ₹30. A personal withdrawal of ₹10, called drawings, leaves just ₹120. The visible increase is ₹20, but the business earned ₹30. Put the withdrawal back when reconstructing earnings. For the opposite reason, remove any extra money the owner put in. That money increased capital without the business earning it.
A proprietor’s capital stays at ₹40,000 despite withdrawing ₹6,000. There is no new investment or other change. What was the result?|₹6,000 profit|₹6,000 loss|Zero profit|₹46,000 profit|The business had to earn ₹6,000 to replace the ₹6,000 taken out and keep capital unchanged.

Follow the goods to name a return
Stand in the doorway of the business whose books you are preparing. A customer brings back a damaged notebook bought on credit. The notebook comes in, so this is a return inward. It reduces sales and the customer’s debt. If the shop then sends it back to its own supplier against a credit purchase, the goods go out. That second event reduces purchases and the shop’s debt to the supplier.
A customer returns ₹300 of a ₹1,100 credit sale before paying. Which entry and balance fit the shop’s records?|Returns inward, ₹800 due|Returns outward, ₹800 due|Returns inward, ₹1,400 due|Purchases book, ₹1,100 due|The shop receives goods back. Reduce what the customer owes by ₹300, leaving ₹800.

Why the wrong side can double a difference
Draw a debit column on the left and a credit column on the right. If a ₹60 credit is entered as a debit, the right column loses ₹60 it should have had. The left column also gains ₹60 it should never have had. Together those changes put debits ₹120 ahead. If the clerk had simply left out that one credit, the gap would have been only ₹60.
A single credit was posted on the debit side instead. Debits now exceed credits by ₹460. What amount went on the wrong side?|₹230|₹460|₹920|₹115|The same sum both increased debits and reduced credits. Each change accounts for half of ₹460.

Whose record already includes the money?
A customer transfers ₹500 directly into the business account. The bank sees it immediately. The shopkeeper learns about it from the statement the next day. Bring the shop’s own record up to date by adding ₹500 once. Now consider a cheque already written in the cash book but still with the payee. Recording it again would deduct the same payment twice. Instead, show the delay when comparing the two records.
The cash book shows ₹3,000. The bank alone has recorded a customer transfer of ₹750 and a fee of ₹50. Find the updated cash book.|₹3,700|₹3,800|₹2,300|₹3,750|The transfer increases the funds and the fee reduces them. ₹3,000 + ₹750 − ₹50 = ₹3,700.

Which costs can you trace to the product?
Imagine a bakery working on a wedding order. Flour used in the order, the baker’s time spent on it and a special mould rental just for it can all be traced directly to the order. Together these direct costs form prime cost. Rent for the kitchen shared by many orders is factory overhead. It helps production too, so include its allocated share when moving from prime cost to total production cost.
An order uses ₹400 of cloth and ₹250 of direct labour. Its share of workshop rent is ₹80. With no other costs, what is prime cost?|₹650|₹730|₹400|₹330|Cloth and direct labour belong directly to this order. Shared workshop rent enters production cost after prime cost.

Read a profit-sharing ratio as equal portions
A partnership deed is an agreement about how the business is run. If it gives one partner an allowance before profits are shared, set that amount aside first. The ratio applies to the remainder. For a 2 to 3 split, imagine five identical envelopes. Divide the remainder equally between the envelopes, hand two to the first partner and three to the second, then give the reserved allowance to its recipient.
Profit is ₹17,000. A gets ₹2,000 first. A and B then split the rest in the ratio 2 to 3. What is A’s total?|₹8,000|₹6,000|₹6,800|₹9,000|₹15,000 remains. Each of five parts is ₹3,000. A receives two parts plus the ₹2,000 allowance.

Why leave a little value at the end?
A cart costs ₹11,000. After five years of use you expect to recover ₹1,000 by selling it, after disposal costs. That final amount is its residual value. The five years together use up ₹10,000, so an equal yearly charge is ₹2,000. Each charge is an expense for that year. Accumulated depreciation adds all charges so far, showing how much of the cart’s original cost has already been allocated.
A machine costs ₹26,000 with ₹2,000 residual value and six years of use. What is its carrying amount after two full straight-line years?|₹18,000|₹16,000|₹22,000|₹8,000|Allocate ₹24,000 over six years. Two charges of ₹4,000 reduce the original ₹26,000 to ₹18,000.

Read first in, first out like a queue
Line up three packets costing ₹10 each and then five costing ₹12 each. If four leave under first in, first out (FIFO), remove all three old packets and one new packet. The cost of those four is ₹42. The four still waiting cost ₹48. Check the split by adding ₹42 and ₹48. You get the original ₹90. A customer’s selling price plays no part in this split.
A store has 4 old units at ₹5 and 6 new units at ₹8. It sells 7. What is the FIFO cost of those sold?|₹44|₹24|₹56|₹35|The oldest four cost ₹20. The next three cost ₹24. Together they cost ₹44, leaving three newer units.

How a club can spend cash yet retain value
A club turns ₹12,000 in its bank account into a projector worth ₹12,000. The payment goes into the receipts and payments account. The club still owns something useful, so expensing the whole payment immediately would ignore the benefit future members receive. With a four-year life, no residual value and equal use, charge ₹3,000 each full year. After the first year, ₹9,000 remains as an asset.
A club buys equipment for ₹15,000 on the first day of the year. It lasts five years with no residual value. Under straight-line depreciation, how much does it reduce this year’s surplus?|₹3,000|₹15,000|₹12,000|₹0|The cash payment is ₹15,000. Only one fifth of its useful life has passed, so the year bears ₹3,000.

Why the bank pays less than the bill says
Imagine holding an accepted bill for ₹5,000 due later. You can wait for payment or receive cash early from a bank. The bank keeps a charge called the discount for the time left until payment. An annual rate covers twelve months. If just two months remain, use two twelfths of the annual charge. The buyer still owes the face value, meaning the full sum written on the bill.
A bank pays the holder ₹9,700 for an accepted ₹10,000 bill. There are no other fees. What is the discount and how much is payable at maturity?|₹300 discount, ₹10,000 payable|₹300 discount, ₹9,700 payable|₹9,700 discount, ₹300 payable|₹0 discount, ₹10,000 payable|The bank retained ₹10,000 − ₹9,700 = ₹300. Early payment to the holder leaves the buyer’s original obligation unchanged.

What a control total can miss
Suppose Ravi owes ₹700 and Asha owes ₹300. A clerk receives ₹100 from Ravi but reduces Asha’s balance instead. The pages now show ₹700 and ₹200. Their sum, ₹900, agrees with the correct overall balance. A check against the control account alone will pass. The receipt bearing Ravi’s name shows which page should have changed. This is why checking individual accounts still matters even when the totals agree.
A ₹250 credit sale to Nina is posted to Kiran’s page instead. The sales total is correct. What will the customer control check show?|Totals agree despite wrong personal balances|Customer pages are ₹250 too high|Customer pages are ₹250 too low|Totals differ by ₹500|One customer has ₹250 too much and another has ₹250 too little. The errors cancel in the sum.
`)
sequence('eco',1,`
How an audit question leads to evidence
Imagine a department buys 200 desks for schools. Start by asking whether the purchase followed the rules. For that, examine approvals and bills. Now ask whether the desks actually reached classrooms. A bill alone cannot answer that. Compare delivery records with desks found in schools. This difference explains why an auditor can raise a concern even when every amount adds up. The findings help elected representatives question the department.
An audit asks whether a free textbook scheme reached the intended children. Which evidence best answers that question?|Distribution registers checked with recipients|The printing budget alone|A supplier’s price quotation|The date the scheme was announced|Checking actual receipt tests whether children got the books. Spending authority and prices alone cannot establish delivery.

Find the whole that each percentage refers to
Imagine 100 equal tokens representing the taxes available for sharing. Put 40 tokens in a box marked states. This first split between levels of government is vertical. Now give a particular state one quarter of the tokens inside that box. That horizontal split gives the state 10 tokens. Its share is 25% of the states’ box and 10% of the original pool. These figures are just an illustration.
In a sample allocation, a state gets ₹12 crore out of the states’ ₹60 crore. The original pool was ₹200 crore. What is its horizontal share?|20%|6%|30%|12%|Horizontal sharing uses the amount for all states. ₹12 crore divided by ₹60 crore is one fifth, or 20%.

Where to plot a production choice
Draw tables along the horizontal axis and chairs up the vertical axis. Each point is one day’s production plan. If the workshop can make at most six chairs alongside two tables, mark the point (2, 6) on its boundary. A plan of two tables and four chairs lies inside. Two tables and seven chairs lie beyond what today’s tools and workers can achieve. Better tools can move the boundary itself.
With the available workers and tools, a shop can make at most nine stools alongside three desks. Where does a plan of three desks and ten stools lie?|Outside the current frontier|On the frontier|Inside the frontier|At the origin|Keeping desks at three leaves capacity for only nine stools. The tenth requires more capacity or fewer desks.

Turn the market equations into a price
P stands for the price per unit. Suppose buyers want 50 − 2P units and sellers offer 5 + P. At equilibrium both expressions count the same number of units. Write 50 − 2P = 5 + P. Add 2P to both sides to get 50 = 5 + 3P. Subtract 5, then divide 45 by 3. At P = 15 both quantities are 20. Substituting the price checks your answer.
Demand is 60 − P and supply is 12 + 2P. How many units trade at equilibrium?|44|16|48|28|Equate the quantities. 48 = 3P gives a price of 16. Demand is 60 − 16 = 44 and supply is 12 + 32 = 44.

How a higher price can cut earnings
Revenue is the money collected from customers before subtracting costs. Multiply the price by the number sold. At ₹10 each, 100 tickets bring in ₹1,000. If a ₹1 rise drives sales down to 80, each ticket earns more but the entire batch brings in only ₹880. Demand reacted strongly. For a small price change, compare the percentage response in sales with the percentage change in price to anticipate which effect wins.
A seller raises the price from ₹20 to ₹22. Sales fall from 50 to 48 units. What happens to revenue?|Rises by ₹56|Falls by ₹56|Rises by ₹100|Falls by ₹40|Revenue moves from 20 × 50 = ₹1,000 to 22 × 48 = ₹1,056. The price increase outweighs the lost sales.

Why the sign matters when two goods are involved
When someone buys a bicycle, they may also want a helmet. If bicycles become cheaper, demand for helmets may rise. The price change has a minus sign and the demand change has a plus sign. Their ratio is negative, consistent with two goods being used together. For alternatives such as two brands of soap, raising one price may push customers towards the other brand. Both changes would then be positive.
A 12% fall in the price of one brand of milk leads to a 3% fall in demand for a rival brand. Other things equal, what is the cross elasticity?|+0.25|−0.25|+4|−4|Divide the change in rival demand by the price change. −3 divided by −12 gives +0.25. Buyers can switch brands.

What does the slope of the budget line mean?
Put notebooks on the horizontal axis and pens on the vertical axis. A notebook costs ₹20 and a pen costs ₹5. Along a fully spent budget, buying one more notebook costs four pens. That is the market trade-off. Your marginal rate of substitution (MRS) measures how many pens you would willingly give up per extra notebook while staying equally satisfied. At a smooth interior optimum, the two trade-offs match.
X costs ₹12 and Y costs ₹4. A shopper spends the whole budget. To buy two extra X while keeping spending fixed, how many Y must go?|6|3|8|2|The extra X cost ₹24 in total. Each Y given up releases ₹4, so six must go.

Check which resources were allowed to grow
A printing shop doubles its staff and keeps the same printer. Even if output rises by less than double, this experiment tells you little about returns to scale. Workers are sharing an unchanged machine. To test scale, raise every input in the same proportion, including space and equipment. Compare the percentage increase in output with that common percentage. Equal increases mean constant returns, even if nothing has doubled.
A workshop raises every input by 25%. Output grows from 80 to 104 units. Which returns to scale does this suggest?|Increasing|Constant|Decreasing|Impossible to tell because output did not double|Output rises by 24 on a base of 80, or 30%. That exceeds the 25% increase in all inputs.

Why a new cost can pull down an average
Imagine two deliveries together cost ₹100. Each costs ₹50 on average, even if their actual costs differ. A third delivery costing ₹35 pulls the average down to ₹135 ÷ 3 = ₹45. Total cost rose, yet cost per delivery fell. Think of marginal cost as the amount the newcomer brings to the group. An extra unit costing exactly the old average would leave the average unchanged.
A bakery makes 10 cakes at an average cost of ₹30. The eleventh costs an extra ₹41. Find the new average cost.|₹31|₹30|₹41|₹35.50|The first ten cost ₹300 together. Add ₹41 and divide the ₹341 total by all eleven cakes.

Find quantity first and price second
For a single-price monopoly, Q means units sold and P is the price buyers will pay per unit. Marginal revenue (MR) measures the increase in total receipts from another unit. Marginal cost (MC) measures its extra cost. Suppose MR = 70 − 2Q and MC = 10. Setting them equal gives 60 = 2Q, so Q = 30. Use the demand equation P = 70 − Q to obtain ₹40. The ₹10 figure describes the last unit’s cost.
A monopolist faces demand P = 90 − Q, MR = 90 − 2Q and constant MC = 30. Which quantity and price maximise profit?|30 units at ₹60|60 units at ₹30|30 units at ₹30|45 units at ₹45|Set 90 − 2Q equal to 30. This gives Q = 30. The demand curve then gives P = 90 − 30 = ₹60.

Classify the work even when the product stays the same
Follow a mango. Growing and picking it draws on natural resources, so farming belongs to the primary sector. Turning the mango into bottled juice changes the product, making this secondary activity. Selling the juice or delivering it is a service, so each belongs to the tertiary sector. A single business can perform all these tasks. When the question names one step, classify what happens during that step.
A dairy cooperative raises cattle, converts milk into cheese and delivers cheese to shops. Which step is a secondary activity?|Making the cheese|Raising cattle|Driving the delivery van|Taking orders by phone|Making cheese transforms milk into a new product. Raising cattle is primary and transport and order handling provide services.
`)
sequence('eco',12,`
Why money earned abroad can change the total
Think of GDP as a map showing where production happened. To move to gross national income (GNI), follow the income from that production to the residents who earn it. Add residents’ earnings from production abroad and subtract non-residents’ earnings from production here. The difference is net primary income from abroad. If payments going out exceed earnings coming in, that difference is negative. GNI will then be below GDP.
GDP is 800. Residents earn 35 in primary income abroad and non-residents earn 55 here. Find GNI.|780|820|890|745|Net primary income from abroad is 35 − 55 = −20. Add this signed amount to 800 to get 780.

Why an unsold item can count this year
Suppose a factory makes ten chairs this year and sells eight to local households. The other two are still new production, even though customers have yet to pay for them. The increase in the factory’s stock counts as investment in inventories. When those chairs sell next year, household spending on them rises and the stock falls. This prevents the same chairs being counted as new production twice.
A factory produces 50 identical tables valued at ₹1,000 each and sells 44. Starting with no tables, what is the value of inventory investment?|₹6,000|₹44,000|₹50,000|₹0|Six newly made tables remain in stock. At ₹1,000 each, the stock increase contributes ₹6,000 to investment.

Why output growth can leave less for each person
Per capita means per person. Imagine a village with 100 people producing 500 baskets. That works out to five baskets a person on average. A year later it produces 540 baskets, but 120 people now live there. Divide 540 by 120 to get 4.5. The village produces more overall while the average falls. This average describes the whole village and cannot tell us how baskets are shared among families.
A town’s output rises from 600 to 660 units and population from 200 to 220. What happens to output per person?|Stays at 3 units|Rises by 10%|Falls by 10%|Rises to 3.3 units|600 ÷ 200 and 660 ÷ 220 both equal 3. Output and population grew at the same rate.

Who belongs in the unemployment calculation?
Sort people into three groups. Some have work. Others have no work but are available and seeking it. A third group, such as full-time students who neither work nor seek a job and are unavailable, stays outside the labour force. For this example, divide the second group by the first two groups together. A person can move from the third group into the second without losing a job. They simply began looking for one.
There are 72 employed adults, 8 available jobseekers without work and 20 adults outside the labour force. Find the unemployment rate.|10%|8%|11.1%|28%|Only 72 + 8 = 80 belong to the labour force. Eight out of 80 means 10%.

How to find a bottleneck in a delivery chain
Imagine a farm can pack 90 crates, a truck can carry 60 and the market can receive 80 each day. Every crate must pass through all three stages. Even though the farm can prepare 90, only 60 can complete the journey. Increasing truck space to 100 helps, but deliveries now stop at 80. The receiving area has become the new bottleneck, the stage that limits the entire chain.
A mill can process 120 sacks daily. Vans carry 75 and shops can accept 90. If van capacity rises to 110, how many additional sacks can reach shops each day?|15|35|45|90|Deliveries initially stop at 75. After the upgrade, shops cap deliveries at 90. The increase is 90 − 75 = 15.

What a lower import duty changes
An import duty is a tax on goods entering a country. Suppose a component costs ₹100 abroad and the duty is 20% of that price. Ignoring delivery and other charges, the importer pays ₹120. If the duty falls to 5%, the total drops to ₹105. Domestic producers now face cheaper foreign competition. A local factory using that imported component may also face lower production costs. The factory’s ownership can remain unchanged.
An imported part costs ₹200 before duty. A reform cuts duty from 15% to 5% of that price. With no other changes, how much does the importer save per part?|₹20|₹10|₹30|₹40|The duty falls from ₹30 to ₹10. The ₹20 saving comes from a lower trade barrier.

Why one deposit appears on two different sides
When you put ₹1,000 into a bank account, you gain the right to withdraw that money under the account terms. The deposit is your asset. From the bank’s side, it owes you the money, so the deposit is its liability. A loan reverses the direction. The borrower owes repayments and the lending bank holds the right to receive them. Always identify whose records the question describes.
A commercial bank grants a shop a loan. How is the outstanding loan principal viewed by the two parties?|Asset for the bank, liability for the shop|Liability for both|Asset for both|Liability for the bank, asset for the shop|The bank can collect the principal. The shop must repay it. Those rights and obligations point in opposite directions.

Read a rate change in basis points
A percentage point is the difference between two rates written as percentages. Split one percentage point into 100 equal pieces. Each piece is a basis point. A rise from 6% to 6.40% is 0.40 percentage points, or 40 basis points. Starting with a change in basis points, divide by 100 before adding or subtracting it from a quoted rate. A rate cut takes the result down.
A policy rate of 6.25% is cut by 35 basis points. What is the new rate?|5.90%|6.60%|5.75%|6.215%|35 basis points equal 0.35 percentage points. Subtract 0.35 from 6.25 to get 5.90%.

Why a balanced revenue account can still need borrowing
Suppose recurring receipts such as taxes exactly cover current spending such as salaries and interest. The revenue deficit is zero. A new bridge still has to be paid for. Creating that long-lived asset is capital spending, so it enters total expenditure. If the government recovers some money it previously lent, that receipt can help pay for the bridge without creating new debt. Only the remaining gap needs financing.
Revenue receipts and revenue spending are each ₹300 crore. Capital spending is ₹80 crore and non-debt capital receipts are ₹15 crore. Find the fiscal deficit.|₹65 crore|₹0|₹80 crore|₹95 crore|The revenue amounts cancel. ₹80 crore of capital spending less ₹15 crore of available non-borrowed funds leaves ₹65 crore.

Separate investment from income earned on it
Suppose a resident buys shares in a foreign business. The purchase changes the resident’s ownership of a financial asset, so it enters the financial account. Later the business pays the resident a dividend, a share of its profits. That payment is income earned from owning the asset. It enters the current account as primary income. The two payments concern the same shares but answer different questions about them.
A resident receives interest from an overseas bond. Where does that interest income enter the balance of payments?|Current account, primary income|Merchandise exports|Financial account, purchase of a bond|Current account, personal transfer|Interest rewards the lender for providing funds. Buying the bond was a financial transaction. Earning interest on it is primary income.

Why a digital record needs more than a reference number
Imagine submitting a form and getting a receipt with a number. The number helps staff find your application. To discover why it has taken three weeks, staff also need a record of when each office received it, what action it took and when it passed the form on. This is an audit trail. Different users can see the details relevant to their role while unnecessary personal information stays private.
A district wants applicants to follow their own cases without exposing other people’s records. Which feature fits best?|A private status page showing dated steps for the applicant’s case|A public list of all applications with contact details|A homepage showing the total number of cases|A receipt with no further tracking|A private history lets the applicant follow each stage. A public total cannot explain one case, and publishing personal details would expose other applicants.
`)
})();
