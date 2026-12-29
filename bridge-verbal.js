;(()=>{
const chapter=(s,n,content)=>content.trim().split(/\n\s*\n/).forEach((block,i)=>{
 const [heading,body,check]=block.trim().split('\n')
 bridge(s+(n+i),heading.trim(),body.trim(),check.trim().split('|').map(x=>x.trim()))
})
chapter('logic',1,`
Match the job on both sides
A violin belongs in an orchestra and a finger belongs on a hand. Both relationships involve parts and wholes. But an orchestra is a collection of musicians, while a hand is one object with several different parts. A closer match for finger and hand is toe and foot. When several pairs seem possible, try describing the exact kind of part before choosing.
A spark plug is a working part of an engine. Which pair follows that same part-to-machine relationship?|Pedal and bicycle|Carpenter and saw|Clock and hand|Glass and sand|A pedal is a working part of a bicycle. Clock and hand reverses the order by naming the whole first.

Read how much one step changes the output
A linear rule gives the same change in output for each step of one in the input. Suppose 2 produces 11 and 5 produces 23. The input grew by 3 while the output grew by 12. Each input step adds 12 ÷ 3 = 4. From 5 to 7 is two more steps, so the output grows by 8 to reach 31. Try going backwards by subtracting 4 per step.
One linear rule sends 3 to 17 and 7 to 29. What does it send 5 to?|23|20|21|26|Four input steps add 12, so each adds 3. From 3 to 5 takes two steps, giving 17 + 6 = 23.

Is there a factor hiding inside?
A prime number has exactly two positive factors, 1 and itself. A composite number has an extra factor. To see why 77 is composite, arrange 77 buttons in seven rows of eleven. Neither dimension is 1. Try small primes up to the square root when checking a number. A pair of factors cannot both be greater than the square root, since their product would then be too large.
Among 59, 61, 67 and 69, which alone is composite?|69|59|61|67|The digits of 69 add to 15, a multiple of 3. In fact 69 = 3 × 23. The others have no prime factor among 2, 3, 5 and 7.

Read two lines hidden in one
A sudden change from a small number to a large one and back can signal two separate lists. In 3, 40, 7, 35, 11, 30, collect positions 1, 3 and 5 first. They read 3, 7, 11 and rise by 4. Positions 2, 4 and 6 read 40, 35, 30 and fall by 5. Position 7 belongs to the first list, so use 11 + 4.
Two alternating arithmetic lists form 5, 92, 12, 86, 19, 80, 26, __. What goes in the gap?|74|33|73|86|The gap is position 8. Even positions read 92, 86, 80 and then 74, subtracting 6 each time.

Keep repeated initials in their places
An initial is just the first letter of a word. Suppose a question begins T, W, T, F and mentions days of the week. Expand the words to Tuesday, Wednesday, Thursday and Friday. The two T marks stand for different days. The letters alone cannot tell you this. Once you know the named cycle and starting point, write one complete cycle in order and mark the positions you visit.
Start on Friday and move forward two calendar days at a time. Which day follows Friday, Sunday, Tuesday, Thursday?|Saturday|Friday|Monday|Sunday|Two calendar days after Thursday are reached by passing Friday and landing on Saturday.

A rise can get smaller
Take three weekly totals of 20, 30 and 35. The first increase is 10 and the second is 5. Both changes are positive, so the total is still rising. The amount gained each week has slowed. The percentage rates also tell this story. The first gain is half of 20, while the next is only one sixth of 30. Separate the quantity from the size of its change.
A hall receives 100 visitors, then 125, then 145. What happens to attendance and to the number added each week?|Attendance rises and weekly gains shrink|Attendance falls twice|Attendance rises by equal amounts|Attendance rises and weekly gains grow|The weekly increases are 25 and 20. Each is positive, but the second adds five fewer visitors.

Sort a group with a long shared beginning
Imagine sorting plane, plant and planet. All three start with plan. At the next position, e in plane and planet comes before t in plant. Compare the remaining two together. Plane ends just where planet still has a letter left, so plane comes first. The result is plane, planet, plant. Once a letter has separated two groups, later letters cannot move a word across that boundary.
Which word comes second in dictionary order among cart, care, careful and card?|Care|Card|Cart|Careful|After car, d comes before e and t. Care comes before careful because it ends first. The order is card, care, careful, cart.

Use the two ends of the alphabet
Write A over Z, B over Y, then C over X. One row counts up from 1 and the other counts down from 26. Every pair adds to 27. To find the partner of E, take its position 5 away from 27. Position 22 is V. To decode a message built this way, use the same rule again. Subtracting 22 from 27 returns 5.
In an opposite alphabet code, A pairs with Z and B with Y. Which code represents DOG?|WLT|XMU|TLW|WLS|D is 4, O is 15 and G is 7. Their partners are 23, 12 and 20, spelling WLT.

Keep a sum separate from a string of digits
If a code uses letter positions, find out whether it adds the numbers or places them side by side. For CAB, the positions are 3, 1 and 2. Adding gives 6. Writing two digits for each position gives 030102. The extra zeroes make it possible to read the code in pairs. Without a fixed width, 111 could represent 1 then 11 or 11 then 1.
Using two digits for every letter from A = 01 to Z = 26, which word does 160514 decode to?|PEN|PAN|PEA|PET|Split the string into 16, 05 and 14. These are P, E and N.

Read alternating codes in pairs
In the list A, a, B, b, C, c, every letter gets two adjacent places. The capital comes first. Position 1 is A and position 2 is a. The second letter B uses positions 3 and 4. To locate the fifth letter, skip the first four pairs, or eight places. That puts E at 9 and e at 10. Odd positions hold capitals throughout this particular system.
A code assigns A = 1, a = 2, B = 3, b = 4 and continues in that order. Which pair of letters has codes 8 and 11?|dF|Df|eF|dE|The fourth pair is D at 7 and d at 8. The sixth pair begins with F at 11.

Follow addresses in both directions
Picture a theatre with rows labelled 0 and 1, and seats numbered 0, 1 and 2 in each row. The top row reads H O P and the bottom reads R E D. Address 01 means top row and second seat, which is O. Address 10 means bottom row and first seat, which is R. Keep the zero when writing either address because it tells you which direction to move.
Row 0 reads B I G and row 1 reads P E N. Columns are 0, 1, 2. Which row-first addresses spell PIN?|10 01 12|01 10 12|10 11 12|00 01 12|P begins row 1 at column 0. I is in row 0 at column 1. N ends row 1 at column 2.

Count changed fields separately from changed characters
A field is a single labelled part of a record, such as its street, room or city. If Room 38 becomes Room 83, two digit positions have changed, but both changes belong to the same field. If the city also changes from Pune to Puri, a second field has changed. A question asking for fields counts whole entries. One asking for characters counts individual positions within them.
Compare the records “Patna, Hall 17, 24 May” and “Patna, Hall 71, 25 May”. Treat city, hall and date as three fields. How many fields changed?|2|1|3|0|Both hall digits swap, but this is one field. The date is a second changed field. The city stays the same.

Build a picture from the empty spaces
Try to remember ▲ ○ ○ ▲ ○ ○ ▲. You can store it as three triangles with two circles in each gap. There are only two gaps between three triangles, so the total length is three plus four, or seven. This way of remembering helps when the same shape repeats. If someone inserts another circle in just one gap, you can say where the change occurred.
Look at ◆ ○ ○ ◆ ○ ◆ ○ ○ ◆. Which pair of consecutive diamonds has only one circle between them?|Second and third|First and second|Third and fourth|Every pair|The diamonds are in positions 1, 4, 6 and 9. Only positions 4 and 6 have one place between them.

Use a symbol as a small instruction
Suppose a ★ b means twice a plus b. The letters stand for the first and second inputs. The order matters. For 4 ★ 3, double the first input 4 to get 8 and add 3 for 11. Reversing the inputs gives 3 ★ 4 = 6 + 4 = 10. In a nested expression, finish the inner calculation before using its result as a new input.
If a ★ b means 2a + b, evaluate 3 ★ (4 ★ 2).|16|22|18|20|The inner result is 2 × 4 + 2 = 10. Use it as the second input of 3 ★ 10, giving 6 + 10 = 16.

Turn the paper without turning over the page
A quarter turn moves a direction one place around a clock with four marks. Label them up, right, down and left. Start a triangle at down. A clockwise quarter turn takes it to left. One more takes it to up. Its colour stays unchanged unless a separate rule changes it. This is useful when a choice points the right way but has the wrong fill.
A hollow triangle points right. Rotate it three clockwise quarter turns and keep its fill. Which shape results?|Hollow triangle pointing up|Solid triangle pointing up|Hollow triangle pointing down|Hollow triangle pointing left|Starting at right, the three moves are down, left and up. The outline remains hollow.
`)
chapter('logic',16,`
Find what belongs in the missing cell
Picture a square table of three rows and three columns. Suppose each row and column must contain one circle, one triangle and one square. If the last row shows △, □ and a blank, the row needs a circle. Check the column containing the blank. If it also lacks a circle, your answer satisfies both constraints. A clash usually means you assumed the wrong rule or read across the wrong row.
Each row must contain one shape of each kind. The first row is ○ △ □. The second is △ □ ○. The third is □ ○ __. What fills the last cell while keeping each column different too?|△|○|□|◆|The bottom row already has a square and circle. The final column has the same two shapes. Both need a triangle.

Reflect letters by looking at their corners
Draw a capital L with a vertical line on the left and a short foot pointing right. In a mirror on the right, the long line appears on the right and the foot still lies along the bottom but points left. A reflection in water below the letter keeps the long line on the left while the foot moves to the top. A mark touching the mirror line stays there.
An upright capital T has its long crossbar at the top. What happens to that bar in a water reflection across a horizontal line below the T?|It moves to the bottom|It stays at the top|It becomes vertical|It disappears|Reflection across a horizontal line changes top to bottom while keeping horizontal lines horizontal.

Count how many layers are under the punch
Imagine a strip 12 cm long. Fold the leftmost 3 cm to the right along the 3 cm mark. The part from 3 to 6 cm now has two layers. Beyond 6 cm the paper is still one layer thick. Punching at 5 cm therefore makes two holes, at 5 and 1 cm after opening. A punch at 9 cm would make just one. An uneven fold changes which areas are covered.
On a 16 cm strip, fold the first 4 cm to the right at the 4 cm mark. Punch once through all layers at the original 7 cm mark. Where are the holes after unfolding?|1 cm and 7 cm|3 cm and 7 cm|7 cm only|7 cm and 11 cm|The punch is 3 cm beyond the fold at 4 cm. Its partner is 3 cm before the fold, at 1 cm.

Separate the edge pieces from the corners
Take a painted cube and run a finger down one edge. A small cube halfway along touches two outer surfaces. A corner cube touches three. With five pieces along an edge, removing the two corners leaves three pieces with exactly two painted faces. Count the big cube’s edges as four on top, four below and four joining those levels. The twelve edges contribute 12 × 3 = 36 pieces of this kind.
A cube painted all over is divided into 7 × 7 × 7 equal small cubes. How many have exactly two painted faces?|60|84|25|8|Each of twelve edges has seven pieces, but two are corners. Count 12 × (7 − 2) = 60.

Count squares by choosing a starting corner
In a grid with four columns and three rows, try placing a square two cells wide and two high. Its top-left corner can start in columns 1, 2 or 3. Starting in column 4 would send the right edge outside the grid. Only rows 1 and 2 work. That gives three choices across and two down, or six such squares. Change the size and repeat to count the rest.
A complete grid is five cells across and two cells high. How many squares of all sizes fit along its grid lines?|14|10|15|12|Ten individual cells count as squares. Four larger squares span both rows and start in columns 1 through 4. There is no room for a third row.

Use one straight line to replace two turns
Suppose you walk 6 m east and then 8 m north. These moves form two sides of a right triangle. The direct route from start to finish is the long diagonal. Pythagoras tells us its length squared is 6 × 6 + 8 × 8 = 100. A length of 10 m works because 10 × 10 = 100. You walked 14 m along the path but would need only 10 m to go straight back.
Dev walks 7 m east, 15 m north and 1 m east. What is the straight-line distance back to the start?|17 m|23 m|16 m|7 m|Combine the two eastward moves into 8 m. The diagonal squared is 8² + 15² = 289, so its length is 17 m.

Tell the two sides of the family apart
Maternal means through the mother. Paternal means through the father. Start with the person whose family you are describing. Picture your father standing beside his sister. She is your paternal aunt. Her daughter belongs in your generation and is your cousin. Travel back along the same chain from your cousin’s point of view. Your father is her mother’s brother, so he is her maternal uncle.
M is N’s mother. K is M’s brother and has a daughter L. What is K’s relationship to N?|Maternal uncle|Paternal uncle|Cousin|Grandfather|From N go to mother M, then to her brother K. L is N’s cousin and has no effect on the answer.

When a person faces you, their left is on your right
Draw a table shaped like a clock and place a person at twelve facing the centre. They look down the page, so their left hand points towards three. That is the clockwise direction. Move the person to six, still facing the centre. Their left hand now points towards nine, again clockwise from their seat. Turning everyone outward reverses the rule. Use the person named after “left of” as your starting point.
P, Q, R and S sit clockwise around a table facing outwards. Who sits immediately to the left of R?|Q|S|P|R|An outward-facing person’s left is anticlockwise. Move one seat back from R to Q.

Count a meeting only once
If five friends each greet all the others with one handshake, each friend has four partners. Multiplying five by four gives twenty mentions of a handshake. But Anita shaking hands with Bijoy and Bijoy shaking hands with Anita describe the same event. Divide by two to get ten handshakes. A different count works when people send separate messages, because the message back is a new event.
Six players exchange exactly one handshake per pair. They also each send one individual message to every other player. How many messages and handshakes are there together?|45|30|60|36|Six people each send five messages, giving 30. Handshakes count pairs once, so there are 30 ÷ 2 = 15. Add them to get 45.

The hour hand keeps moving
A clock face is a full turn of 360°. Divide by twelve equal spaces to get 30° between neighbouring hour marks. At 4:20 the hour hand has already moved a third of the way from 4 to 5. It is 120° + 10° = 130° from twelve. The minute hand points to 4, at 120°. The gap is only 10°, even though the hour hand started at the same mark.
What is the smaller angle between the hands of a clock at 3:20?|20°|30°|10°|40°|The hour hand has moved 10° past 3 to reach 100° from twelve. The minute hand is at 120°. Subtract to get 20°.

Decide how often a person should count
Imagine a class with 14 chess players, 11 swimmers and 5 who do both. Adding the two lists gives 25 entries. Five people have two entries each. To find everyone taking part, remove one extra entry for each of the five people. That leaves 20. To find those taking part in exactly one activity, remove those five people from the count altogether. Then only 15 remain.
Nineteen people enjoy painting, 16 enjoy music and 7 enjoy both. How many enjoy just one of these activities?|21|28|35|14|Painting only gives 19 − 7 = 12. Music only gives 16 − 7 = 9. Add the two separate groups to get 21.

Use the same real example throughout a chain
Some pupils play chess. Every chess player knows the rules. Pick one pupil who plays chess and name her Mira. Both statements now apply to Mira, which proves at least one pupil knows the rules. If the second statement said only some chess players know the rules, that person might be someone else. Check whether your second statement applies to the exact person the first one gives you.
Some guides are photographers. No photographer in the group is a trainee. What necessarily follows?|Some guides are not trainees|Every guide is a photographer|All trainees are guides|No guide is a trainee|Pick a guide who is a photographer. That person cannot be a trainee. Other guides might still be trainees.

The word only sets a requirement
“Only members may borrow books” means a borrower must be a member. It leaves open whether a member has actually borrowed anything. A member might never visit the library. To see which direction the rule works in, imagine someone who borrows a book without being a member. That would break the rule. Someone who is a member but borrows nothing follows it perfectly.
Only registered teams may play in a tournament. Team Blue is registered. Assuming everyone follows the rule, what is certain?|Blue meets the registration requirement|Blue has played a match|Blue won its first match|Every registered team played|Registration satisfies one requirement. Nothing says Blue actually competed, won or that all teams took part.

A preference applies after a requirement
A school wants a hall for at least 100 people. Its price must be no more than ₹3,000. Among eligible halls the school prefers the closest. A hall with 98 seats fails the seating requirement even when it is next door. A hall with exactly 100 seats costing ₹3,000 meets both limits. Compare distances only after removing the options that fail either limit.
A workshop needs at least 12 seats and a projector. Choose the cheapest suitable room. Which should be selected?|12 seats with projector for ₹700|15 seats without projector for ₹500|11 seats with projector for ₹450|16 seats with projector for ₹800|Only the ₹700 and ₹800 rooms satisfy both requirements. The ₹700 room costs less.

Describe the effect before proposing a repair
When a colleague misses a handover, you can observe that the next shift lacked a file. You cannot know from that fact alone whether the colleague forgot, faced an urgent task or sent it to the wrong place. A useful conversation starts with the effect and a neutral question. “The evening shift couldn’t find the file. Can we check where it went?” This gives the colleague room to explain while bringing attention back to the task.
A teammate says you interrupted her twice during a discussion. What is the fairest immediate response?|Acknowledge it and invite her to finish|Explain why your idea was more urgent|Ask the room to vote on who was right|Suggest avoiding future discussions|Making space for her to finish directly repairs the interruption. The merits of each idea can be discussed afterwards.
`)
chapter('eng',1,`
A verb alone cannot complete every thought
“While the driver checked the tyres” names a person and gives the action checked, yet you still expect something else. The opening word while tells the reader that a second action happened at the same time. Add “we bought water” and the thought is complete. You can also drop while and let “The driver checked the tyres” stand on its own. Try both repairs when a sentence feels unfinished.
An event reporter needs a full sentence describing what happened at the gates. Which line can stand alone?|The crowd cheered as the gates opened.|While the crowd cheered.|After the gates opened.|The crowd outside the gates.|“The crowd cheered” works independently. The words “as the gates opened” add timing. The other groups either leave a thought waiting or lack a verb.

Who receives the action?
“Rita taught herself” means the teacher and learner are the same person. Herself points back to Rita. This is called a reflexive pronoun. With several learners, write “They taught themselves.” Add by to show that someone acted without help. “Rita finished the mural by herself” means she did the work alone. In both uses the ending must agree with the person or people you are referring to.
Which form fits “My sister and I built this shelf by ___”?|ourselves|themselves|myself|herself|The sister and the speaker form the group we. The matching form is ourselves, and by ourselves means without help.

Point to one thing or several
This and that identify one thing, as in this chair and that chair. These and those identify more than one. If you can point to several cups nearby, you can say “These cups are clean.” When pointing to several farther away you might say “Those cups are chipped.” These words already identify which cups you mean. Adding the before them would make two words compete for the same job.
Complete “Please move ___ two boxes beside you onto ___ shelf by the far window.” The speaker points out the boxes and identifies one particular shelf.|those, the|that, an|this, the|those, an|Two boxes need a plural word such as those. The particular shelf is identified by its location, so use the.

One total or several people?
“The number of volunteers is rising” tells us that the total is getting larger. One number is changing, so is fits. In “A number of volunteers are waiting”, the phrase a number of means several. People are waiting, and the verb takes a plural form. Replace the beginning with either the total or several to see which meaning the writer intends.
Choose the verbs in “A number of parcels ___ missing, but the number of complaints ___ small.”|are, is|is, are|are, are|is, is|Several parcels are missing. The total count of complaints is small. Switching a to the changes what the sentence is about.

Let the helper carry the past tense
In “Maya bought a pen”, bought shows that the action happened earlier. To ask a question, bring in did. The helper did now shows past time, freeing the other verb to return to buy. That gives “Did Maya buy a pen?” The same thing happens with a negative. Write “Maya did not buy a pen.” This works even when the simple past looks very different from the basic form.
Which question correctly asks about a completed event yesterday?|Did he bring the file yesterday?|Did he brought the file yesterday?|Does he brought the file yesterday?|Was he bring the file yesterday?|Did already shows past time. Bring is the base verb, while brought is used in a simple past statement.

Look back from a future deadline
Imagine standing at next month’s finish line and looking back at work already done by then. The future perfect expresses that viewpoint. In “By April, we will have planted fifty trees”, April is the point from which we count the completed planting. Build this form with will have and a past participle. Even with she or he, will is followed by have because a modal takes the base verb.
Choose the future perfect in “By the end of this term, she ___ four essays.”|will have written|will has written|will have wrote|has wrote|After will use have. The three forms are write, wrote and written. The participle written completes the future perfect.

Choose a comparison or a group winner
If two people run a race, describe one as faster than the other. If eight people race, the winner is the fastest of all eight. Faster compares one with another. Fastest puts someone at the top of the group. With a longer adjective such as expensive, use more expensive and most expensive. Some forms change entirely, as good becomes better and then best.
Complete “This copy is ___ than yesterday’s, but the original is the ___ of all three.” Use clear.|clearer, clearest|clearest, clearer|more clearer, most clearest|clear, clearest|Than signals a direct comparison, so use clearer. The last phrase selects one copy from three, calling for clearest.

What a deadline allows
“At five” identifies a time. “By five” sets a latest acceptable time, so four thirty also works. “Until five” tells you how long an activity continues. Imagine a library notice saying “Return books by Friday. The desk is open until six.” A Thursday return meets the deadline, and the desk continues to serve readers up to six. Use the action to decide whether it needs a finish point or a duration.
Complete “The guard will remain here ___ noon. Please give him your form ___ eleven.”|until, by|by, until|on, on|in, for|Remaining continues up to noon, so use until. Handing in a form must happen no later than eleven, so use by.

What unless adds to a condition
“Unless you hurry, you will miss the train” warns what happens if you do not hurry. Try replacing unless with if you do not, then read the result aloud. A second negative can accidentally reverse the intended condition. The sentence promises no particular result if you do hurry. You might still miss the train for another reason, such as a platform change.
Which sentence preserves “Unless the payment arrives, we cannot dispatch the parcel”?|If the payment does not arrive, we cannot dispatch it.|If the payment arrives, we cannot dispatch it.|If we dispatch it, no payment has arrived.|We must dispatch it even without payment.|Unless the payment arrives means if the payment does not arrive. The missing payment prevents dispatch.

Who is doing the second action?
Compare “I want to enter” and “I want Asha to enter”. The first speaker plans to enter personally. In the second, Asha is the person expected to enter. After ask, tell and invite you can use a person followed by to and a verb. If a pronoun replaces that person, use the object form. “The captain asked her to wait” places her between the request and the requested action.
Complete “The organisers invited Ravi and ___ to ___ the opening ceremony.”|me, attend|I, attend|me, attending|I, attended|Temporarily remove “Ravi and”. We say “The organisers invited me to attend”. Adding Ravi back gives “invited Ravi and me to attend”.

Find a clue in a surprising result
An unfamiliar word may be explained by a contrast. “Although the room was spacious, the doorway was narrow.” The word although marks a surprise. Narrow suggests very little room at the entrance, so the space inside must have been generous. Spacious means roomy. Try substituting roomy into the sentence and checking that the surprise still makes sense. A word such as cramped would remove that contrast.
“Unlike her talkative cousins, Alia was reserved and spoke only when asked.” What does reserved mean here?|Quiet and restrained|Booked in advance|Eager to interrupt|Angry and rude|Unlike signals a contrast with talkative. Speaking only when asked supports quiet and restrained. A seat can be reserved in a different sense.

Reverse the action while keeping the subject
The opposite of accept can be refuse when the object is an invitation. The opposite of accept can be reject when the object is an explanation. Keep the same subject, object and grammatical form, then make the action go the other way. For “The store increased its prices”, a suitable opposite is decreased. Cheap describes a price and cannot take the place of the past-tense verb increased.
In “The panel approved the application”, which word gives the opposite decision?|Rejected|Accepted|Examined|Delayed|Rejected gives a decision against the application. Delayed tells us only about timing and examined describes the review process.

Expand the apostrophe before choosing
They’re is a shortened form of they are. If you can expand the words without breaking the sentence, the apostrophe belongs there. Their answers “Whose?” and goes with something a group owns or is connected to. There can point to a place. In “They’re keeping their bags there”, you can hear the same sound three times but the jobs are being, ownership and location.
Complete “___ sure that ___ tickets are still in the drawer over ___.”|They’re, their, there|Their, there, they’re|There, they’re, their|They’re, there, their|The sentence starts with They are sure. The tickets belong to them, so use their. The final word points to the drawer’s location.

Keep the beginning of a word intact
Notice the double r in occur when it becomes occurred and occurrence. The last syllable carries the stress, and adding the vowel ending doubles the final r. The two c letters in occur stay in place as well. To remember occurrence, write occurr first and add ence. Compare the result letter by letter with the related forms occurring and occurred. All three keep both pairs of doubled consonants.
Which sentence uses the standard spelling throughout?|The error occurred on two occasions.|The error occured on two occasions.|The error occurred on two occassions.|The error ocurred on two ocasions.|Occurred has two c letters and two r letters. Occasions keeps two c letters but has only one s before the i.

Decide whether the scene is literal
Someone may actually spill beans while cooking. In a conversation about a secret, “spill the beans” usually means reveal the secret. Check whether the words describe objects in the scene. If nobody is cooking and a friend immediately learns about a surprise, a disclosure explains what happened. Compare “keep it under your hat”, which asks someone to keep information private. The two expressions lead to opposite outcomes.
“Mohan knew the result but kept it under his hat until the ceremony.” What did he do?|Kept the result secret|Changed the result|Forgot the result|Read it aloud early|The phrase describes keeping information private. Until the ceremony tells us how long Mohan kept quiet.
`)
chapter('eng',16,`
What single detail changes the word?
An author writes a book, an editor revises it and a translator puts it into another language. All three work with words. If you see “a person who changes a written text from Hindi to Tamil”, underline “written” and “another language”. These details point to translator. A person working with spoken language at a meeting is usually called an interpreter. Use the difference between two nearby meanings to choose precisely.
Which person conveys a speaker’s words aloud in another language during a live meeting?|Interpreter|Editor|Publisher|Biographer|Spoken communication between languages is the work of an interpreter. An editor revises material and a biographer writes about a life.

What does the extra word do?
“Look up” can mean raise your eyes, as in “Look up at the stars.” But “look up a word” means search for information. The object helps you decide. Now compare “I looked up the address” and “I looked the address up.” Both work. Replace “the address” with “it” and only “I looked it up” works. Some verb pairs stay together. We say “look after her” when we mean take care of her.
“The child needs care while I am away.” Which request fits?|Please look after him.|Please look him after.|Please look him up.|Please look into him.|To care for a person is to look after that person. After stays beside look even when a pronoun follows.

Count the items you can name
In “The advice was helpful”, advice refers to guidance in general. English treats it as an uncountable noun. To count individual suggestions, give them a unit. One piece of advice was helpful. Two pieces of advice were helpful. Notice that “pieces” now controls the verb. This works with information and equipment too. If you see a number before one of these words, check whether a counting unit is missing.
Find the faulty part in “Our coach / gave us / three useful advices / before the race.”|three useful advices|Our coach|gave us|before the race|Use “three useful pieces of advice” or “three useful suggestions”. The number counts individual suggestions.

Read the second half as evidence
“The box felt surprisingly __, although it was full of books.” A full box usually feels heavy. “Although” tells us the actual result goes against that expectation, so try “light”. If the sentence read “The box felt __ because it was full of books”, the reason would support “heavy”. The same scene can require opposite words. Read both halves aloud with your choice and check that the link between them makes sense.
“Although the recipe looked complicated, the steps were __ enough for a child to follow.” Which word fits best?|simple|unclear|confusing|difficult|A child could follow the steps. Although signals a contrast with the complicated appearance, so simple fits both clues.

Who did the opening action?
“Walking to school, the rain soaked Kavya.” The first words leave the walker unnamed. Readers expect the next subject, “the rain”, to be doing the walking. Put Kavya there instead. “Walking to school, Kavya got soaked in the rain.” Another repair is to name the walker inside the opening part. “While Kavya was walking to school, the rain soaked her.” Both repairs keep the same person, event and time.
Rohan was packing his bag when he found a coin. Which sentence says this clearly?|Packing his bag, Rohan found a coin.|Packing his bag, a coin appeared.|Packing his bag, a coin was found by Rohan.|Packing his bag, the floor revealed a coin.|In the first sentence the person immediately after the comma is doing the packing. A coin or a floor cannot pack a bag.

Follow the person receiving the action
“She helped him.” Ask two questions. Who helped? She did. Who received the help? He did. To give the receiver first place, change “him” to “he”, the form used as a subject. Keep the action in the past with “was helped”. Put the helper after “by”, where “she” becomes “her”. The result is “He was helped by her.” Checking who actually did the helping catches a surprisingly easy reversal.
Which sentence gives “They praised us” in passive voice?|We were praised by them.|They were praised by us.|We are praised by them.|Us were praised by they.|We received the praise. Were keeps the past tense and agrees with we. After by, they changes to them.

Why does “being” appear?
“The mechanic was fixing the bike at noon.” Picture a photograph at noon. Work was still happening. “The bike was fixed” could suggest a completed job, so keep the ongoing action with “was being fixed”. Think of “was” as the time marker, “being” as the sign that work was in progress, and “fixed” as the action. With two bikes, only the first word changes to “were”.
Change “The guards were checking the bags at nine” to passive voice while keeping the action in progress.|The bags were being checked by the guards at nine.|The bags have been checked by the guards at nine.|The bags were checked by the guards at nine.|The bags are being checked by the guards at nine.|Bags is plural and the scene is in the past, so use were. Being keeps the checking in progress.

Whose words are you reporting?
On Tuesday, Manu told his sister, “I have lost your key.” Imagine telling a friend about it on Friday. “I” meant Manu, and the key belonged to his sister. Say “Manu told his sister that he had lost her key.” The loss happened before Manu spoke, so a standard shift into past reporting changes “have lost” to “had lost”. You can replace the pronouns with names in your head to check ownership.
Asha said to Vikram, “I have packed your lunch.” Report this later with the usual tense shift.|Asha told Vikram that she had packed his lunch.|Asha told Vikram that he had packed her lunch.|Asha told Vikram that she had packed her own lunch.|Asha told Vikram that he would pack his lunch.|Asha did the packing and Vikram owned the lunch. Have packed shifts to had packed.

Turn a question into a statement inside a report
“When did the train leave?” In a direct question, “did” comes before the subject and shows past time. Inside a report, the words after “when” follow statement order. Start with “the train”, then put the time into the verb. With the usual tense shift, we get “He asked when the train had left.” The question word already tells us what was asked. We need no extra “if” here.
“Why did you stop?” the coach asked me. Which report uses standard backshift?|The coach asked me why I had stopped.|The coach asked me why had I stopped.|The coach asked me if why I had stopped.|The coach asked me why did I stop.|Why introduces the question. In the report, the subject I comes before had stopped.

Find the main sentence hiding inside
“The boy who won the race hugged his coach.” Temporarily lift out the detail “who won the race”. You still have a complete sentence, “The boy hugged his coach.” The extra detail tells us which boy, so it belongs immediately after “the boy”. If you place it after “coach”, you change the winner. When two possible orders sound grammatical, check which person each detail describes.
Start with “The woman”. The woman wore glasses and helped us. Arrange P “helped”, Q “who wore”, R “us”, S “glasses”.|Q S P R|P R Q S|Q P S R|S R Q P|Who wore glasses describes the woman. Removing that part leaves “The woman helped us.”

Watch how a new object becomes familiar
“A parcel arrived. The parcel had no label. This puzzled the clerk.” The first sentence introduces something new with “a”. The second uses “the” because we now know which parcel. In the third, “this” points back to the missing label. If a sentence begins with “this problem”, find the earlier event that actually creates a problem. Naming a person or place alone may leave that link unexplained.
Order these events. P “This delay made her miss the opening song.” Q “Asha booked a taxi to the concert.” R “The taxi arrived thirty minutes late.”|Q R P|R P Q|P Q R|Q P R|A taxi is introduced before the taxi can arrive late. This delay refers to that late arrival.

Let a later clue settle an earlier blank
“Dev __ the match. He sat in the stands and cheered his teammates.” The first line alone allows “played” or “watched”. The second places Dev among the spectators, making “watched” the better choice. Now read “Dev watched the match. He __ in the stands yesterday.” The missing word must fit the past event, so choose “sat”. A passage gives you clues about both meaning and grammar, often in different places.
“Rita __ the invitation. She sent a polite note saying she could not attend.” Which word best fills the gap?|declined|accepted|printed|designed|The note tells us Rita refused the invitation politely. Declined expresses that decision.

How much can one action tell you?
“Imran saw a wallet on a bench. He took it to the station desk without opening it.” The story gives us his action. We can reasonably infer that he wanted the owner to recover it. We cannot say the wallet contained cash or that the owner thanked him. Both are possible, but neither follows from the lines. Look for the smallest conclusion that explains the action and needs the fewest extra facts.
“Before handing over the parcel, Jo checked the name twice against the receipt.” Which quality does this action most clearly show?|Carefulness|Generosity|Impatience|Bravery|Checking twice reduces the chance of giving a parcel to the wrong person. The passage shows attention to accuracy.

Separate a target from a result
“A town plans to plant 500 trees by July. As of May, workers have planted 320.” Circle the two time phrases mentally. July is the target date. May tells us when someone counted the work already done. The gap is 500 − 320 = 180 trees. The report does not guarantee that the town will finish in July. Words such as “plans”, “expects” and “aims” signal an intention or forecast.
“A district aims to open 40 reading rooms this year. By June, 26 had opened.” How many more would meet the target?|14|26|40|66|Subtract the 26 rooms already open from the target of 40. The remaining 14 are still needed.

Find what the writer wants changed
“Longer library hours are welcome. Yet students still lack quiet desks. The college should reserve one room for silent study.” The first line gives credit. “Yet” introduces the remaining problem. The final line recommends a solution. A summary that only says “The writer likes longer hours” misses the reason the paragraph was written. Ask which change would solve the problem the writer spends time explaining.
“New cycle lanes are welcome, but parked cars often block them. The city should keep these lanes clear.” What does the writer want most?|Prevent cars from blocking cycle lanes.|Remove the cycle lanes.|Build more car parks outside the city.|Ban all cars throughout the city.|The writer values the lanes and identifies parked cars as the obstacle. Keeping the lanes usable is the specific recommendation.
`)
})();
