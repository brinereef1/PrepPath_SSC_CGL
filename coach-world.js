// Supplemental teaching, in the same subject and lesson order as world.js.
;(() => {
  const teach = content => {
    for (const block of content.trim().split(/\n\s*\n/)) {
      const [key, heading, intro, explanation, problem, first, second, third, misconception, check, answer] = block.split('\n').map(s => s.trim())
      coach(key, heading, intro, explanation, problem, [first, second, third], misconception, check, answer)
    }
  }

  teach(`
ga1
How broken shells reveal a trade network
Imagine emptying a tailor’s bin. Small scraps, loose thread and broken needles tell you that somebody made clothes there. A finished shirt alone could have come from a shop. Archaeologists use the same reasoning when they study a settlement.
Harappan craftspeople turned seashells into bangles and other objects. Coastal settlements such as Nageshwar had easy access to shells. People living far inland could obtain the objects through exchange. They might also obtain raw shells to work on themselves.
Two ancient towns contain shell bangles. How could you decide which town had a workshop?
In the first town, list what survives. You find finished bangles in houses, suggesting people owned or wore them.
In the second town, you also find cut shells, unfinished rings and waste pieces in one room. These are traces of several stages of production.
The second town has stronger evidence of local manufacture. To test whether it supplied the first town, compare the shape, material and age of the finds.
The nearest town to the sea need not be the only workshop. Raw materials could travel too.
Would one finished stone bead prove that the room was a bead workshop?
No. Drills, partly shaped beads and stone chips together would make a much stronger case.

ga2
Why some small kingdoms grew much larger
An early ruler needed to feed soldiers, pay workers and defend settlements. Farmers could support those activities when they produced a surplus, meaning food left over after meeting their own needs. A ruler could collect part of that surplus as tax.
Magadha had several advantages. Rivers provided water and routes for carrying heavy loads. Nearby forests supplied elephants for armies, and iron ore in the region could be made into tools and weapons. A town controlling several river routes could also collect revenue from trade.
Why would a ruler move a capital from a place surrounded by hills to a settlement near important river routes?
Start with Rajagaha, an early capital of Magadha. The surrounding hills helped protect it from attackers.
Now imagine a growing kingdom sending grain and soldiers across a much wider area. Boats can carry large loads between settlements along rivers.
The later capital, Pataliputra, offered access to important waterways. A larger kingdom benefited from that transport and communication network.
Good soil alone cannot explain a powerful kingdom. People also needed ways to collect, move and protect the harvest.
Why might a merchant favour a river town even without owning farmland?
More boats bring buyers and sellers together. A merchant can buy supplies and send goods onward from the same market.

ga3
Why Ashoka put messages on stone
An edict is an official announcement. An inscription is any writing cut into a lasting surface. Ashoka’s edicts survive because workers carved them on rocks and pillars. They give us direct evidence of what the ruler wanted people and officials to hear.
The Mauryan empire included communities with different languages and customs. Many edicts use forms of Prakrit written in the Brahmi script. Some in the northwest use other scripts or languages. Officials could also read messages aloud to people who could not read.
A museum label says a message is in Prakrit and written in Brahmi. How can both descriptions be true?
Take a familiar example. You might write a Bengali greeting in Bengali letters or type the same Bengali words using Roman letters.
The language supplies the words. The script supplies the written signs that represent those words.
Prakrit describes the language in this case. Brahmi describes how the words appear on the stone.
A royal order asking people to respect others tells us the king’s public policy. It cannot establish that everyone always followed it.
Two inscriptions use the same alphabet. Must they express the same language?
No. English and French both use the Roman alphabet, yet their words and grammar differ.

ga4
How a sultan paid officers across a large territory
Imagine running an army when sending bags of coins over long distances is slow and risky. One solution was to let an officer collect revenue from a particular area and meet agreed expenses from that collection. Under the Delhi Sultanate such an assignment was called an iqta.
The officer, often called a muqti, had duties such as maintaining order and providing soldiers. The ruler could inspect accounts and transfer the officer. This helped the centre keep control of revenue and prevent a local office becoming permanent family property.
Suppose an officer collects 1,000 silver coins. Approved troop expenses are 600 coins and his allowed pay is 150. How much remains for the treasury?
Start with the total collected from the area. The whole 1,000 coins has to be accounted for.
Add the authorised amounts. Troop expenses and pay together come to 750 coins.
Subtract 750 from 1,000. The remaining 250 coins represent the surplus due to the treasury in this example.
Permission to collect revenue does not automatically transfer ownership of every farm in that area.
Why might a sultan send an accountant to inspect the troops as well as the money?
An officer could claim expenses for more soldiers than he maintained. A count would help check the claim.

ga5
How a fixed payment changed life in a village
Land revenue was money demanded from agricultural land. Under the Permanent Settlement in Bengal, the Company fixed the amount it expected from each zamindar. Zamindars collected rent from cultivators. These were two separate payments, involving three different groups.
The harvest could vary with rain or flooding. Even in a poor year the Company expected the agreed revenue. A zamindar who missed payments risked losing the estate at auction. That pressure could pass down to families trying to pay rent from a smaller harvest.
A zamindar owes ₹800 each year. Rent collections fall from ₹1,000 in a good year to ₹650 after flooding. What changes?
In the good year the difference is ₹1,000 minus ₹800, leaving ₹200 before other costs.
In the poor year the obligation remains ₹800. Only ₹650 has come in, so the shortfall is ₹150.
The zamindar must find that money elsewhere or risk default. A fixed government demand can create very different outcomes in different years.
The word permanent describes the government revenue assessment. It gave cultivators no automatic guarantee that their own rent would stay unchanged.
If rent collections rise to ₹1,300 next year, how much extra revenue does the Company receive under this fixed assessment?
None. The assessed payment stays at ₹800 even though collections have risen.

ga6
How a cloth purchase became a political choice
Imagine two kinds of cloth in a market, one imported and one woven locally. A boycott happens when people deliberately stop buying something to put pressure on its seller. Swadeshi encouraged people to produce and buy goods made in their own country.
After the partition of Bengal in 1905, opponents used both methods. A public meeting could reach only the people present. A decision repeated in thousands of shops could affect orders placed with importers and increase demand for Indian weaving.
A family stops buying imported cloth, orders cloth from a local weaver and helps organise a weaving class. Which actions illustrate each idea?
Refusing the imported cloth is a boycott. The family withdraws demand from the product it opposes.
Paying a local weaver puts money into local production. This is the purchasing side of Swadeshi.
Teaching weaving builds the ability to produce more cloth. This also supports Swadeshi, even before anyone sells a finished piece.
A person who buys nothing has withdrawn demand, but local producers gain sales only when someone buys their goods.
Why might a national school have been relevant to a movement best known for cloth?
Supporters also wanted locally organised education. Building institutions was another way to increase self-reliance.

ga7
Hear the rhythm before naming the instrument
Tap four steady beats on a table. Repeat the pattern and make the first tap a little stronger each time. You can hear when one group ends and another begins. Indian classical music organises beats into repeating cycles called talas.
A singer can stretch a phrase across several beats while the percussion player keeps the cycle going. A raga guides the notes and the ways they move. The same rhythmic cycle can therefore support different melodies. In dance, footwork can make the beat visible.
A dancer practises three complete cycles of eight beats. She then performs the same sequence twice as fast. How many beats does she count each time?
One cycle contains eight beats. Three cycles contain 8 + 8 + 8, which gives 24 beats.
Clap the pattern slowly once, then clap it faster. The gaps between claps become shorter.
She counts 24 beats in both performances. At twice the speed the sequence takes half as long.
Tempo tells you how quickly beats pass. The number of beats in a cycle is a separate feature.
A performer plays two drums side by side. Which common Indian percussion instrument fits better, tabla or sitar?
Tabla fits. It uses a pair of drums. A sitar produces its melody with plucked strings.

ga8
Read a monument like a visitor
When you see a monument in a photograph, imagine walking through it. An entrance, a path and a place of worship have different purposes. A builder’s choice of where people stand or walk tells us something about the activity the building supported.
At a Buddhist stupa, a gateway called a torana can carry carved stories. A railing marks out a path around the central mound. Walking clockwise around a sacred object is called pradakshina. Visitors keep the object to their right as they move.
A photograph shows a carved gateway leading to a circular path around a solid mound. Where would a visitor walk and why?
Locate the gateway. Its open space allows people to pass through the boundary around the monument.
Follow the path around the mound. A solid central structure offers no large hall for a gathering inside.
The visitor follows the surrounding path for pradakshina. The layout makes movement around the sacred centre possible.
A gateway can be the most decorated part of a photograph. Its size and decoration do not make it the central shrine.
If you walk clockwise around a model stupa, which shoulder stays closer to the mound?
Your right shoulder. At the top of a clock face, imagine moving towards three o’clock with the centre to your right.

ga9
How a league differs from a knockout
In a league, teams collect points over several matches. In a single round robin, every team plays every other team once. In a straight knockout, losing a match puts a team out of the competition. A tournament can use a league first and a knockout later.
A fixture is a scheduled match. Two teams share each fixture. That little fact matters when a question asks you to work out the size of a tournament from a list of teams.
Four teams called Red, Blue, Green and Gold play a single round robin. How many matches are needed before any final?
List Red’s games against Blue, Green and Gold. This gives three different matches.
Blue has already faced Red. Its remaining games are against Green and Gold. You now have five matches.
Green still has to play Gold. This sixth match completes the list. Each team has played three times.
Multiplying four teams by three opponents gives 12 team appearances. Divide by two because one match accounts for two appearances.
If the same four teams play a straight knockout with no third-place game, how many matches decide the champion?
Three. Two semi-finals remove two teams. The final eliminates one more, leaving one champion.
`)
  teach(`
ga10
Why a map can show two places the same clock cannot
Picture a globe with a pin through the North and South Poles. Lines running from pole to pole are meridians. They help you locate a place east or west. Circles drawn around the globe parallel to the equator show how far north or south it lies.
Earth turns towards the east. An eastern town therefore faces the Sun before a western one at the same latitude. A country can still choose one clock for train timetables, offices and schools. That clock follows a chosen reference meridian.
A town lies at 90° E. When the standard clock in India shows noon, what is the town’s approximate local mean solar time?
Compare the town with India’s standard meridian at 82.5° E. Its longitude is 7.5 degrees farther east.
Multiply that difference by four minutes per degree. Seven degrees give 28 minutes and half a degree adds two more.
The town is east, so add 30 minutes. Its local mean solar time is 12.30 pm while its station clock still says noon.
Using the latitude in this calculation gives the wrong time difference. Longitude measures the eastward or westward separation.
What time would a standard railway clock in a town at 75° E show at the same instant?
It would also show noon. Both railway clocks follow Indian Standard Time.

ga11
Follow a grain of sand through the rock cycle
A rock can change without leaving the planet’s crust. Sun, rain and changes in temperature can loosen small pieces at its surface. This breakdown in place is weathering. When moving water or wind takes those pieces away, erosion occurs.
A river may carry sand from a hill to a plain. As the current slows, it drops the grains. Later layers press down on earlier ones. Minerals carried in water can act like cement, binding the grains into sandstone over a very long time.
A road cutting reveals a layer with rounded pebbles held together in a solid mass. What story could explain that appearance?
Rounded edges suggest the pieces rubbed against other pieces as they travelled. Moving water is one possible carrier.
A drop in the water’s speed could have left the pebbles together. Finer material then filled the spaces between them.
Burial and natural cement could have bound the pieces into a sedimentary rock called conglomerate. Its visible fragments are clues to its origin.
A rock forming from fragments can be hard. Hardness alone cannot tell you that a rock cooled from molten material.
What process is happening when a root widens a crack in a rock without moving it downhill?
Physical weathering. Pressure from the growing root breaks the rock in place.

ga12
Where a raindrop goes after it falls
A drainage basin is all the land from which water drains into a river and its smaller streams. A ridge separating two basins is called a water divide. A drop of rain on one slope can reach a completely different sea from a drop on the other slope.
Gravity pulls surface water downhill. On a map, streams that start far apart can join and carry water together. A change high in the basin can therefore change conditions much farther downstream, even where the weather stays clear.
A downstream town has had no rain for three days, yet its river is rising. Can water from another district explain this?
Trace the river upstream on the map. Mark the smaller streams that flow into it before the town.
Suppose heavy rain falls in the hills drained by two of those streams. Runoff enters both channels and moves towards their meeting point.
Their combined flow reaches the town later. The river can rise there because the town shares a drainage basin with the rainy hills.
A district border is an administrative line. Water follows slopes and channels, so one river basin can cover parts of many districts.
A ridge separates two nearby villages. Must both villages drain into the same river?
No. The ridge could be a water divide directing runoff into two different river systems.

ga13
Why a cool hillside can turn invisible water into rain
Water vapour is water in gas form. You cannot see it. The white cloud above a hill consists of tiny water droplets or ice crystals. As moist air rises, the pressure around it falls, so the air expands and cools.
Cooler air reaches saturation with less water vapour. Once the rising air becomes saturated, some vapour can condense around tiny particles. Droplets may join and grow large enough to fall. A mountain can start this chain by pushing an incoming wind upwards.
An island has a north–south mountain ridge. Moist winds arrive from the east. Which side is most likely to support a wet forest?
Draw a line down the middle of a page for the ridge. Mark the right side east and the left side west.
The wind encounters the eastern slope first. Air rises there, cools and may form rain clouds.
The eastern side is the likely wet side. After crossing the ridge the air descends and warms, making clouds less likely in the west.
A wind is named for the direction it comes from. An easterly wind travels towards the west.
If the incoming moist wind reverses direction, which slope becomes windward?
The western slope. It now meets the incoming air first.

ga14
How soil changes a farmer’s water supply
Take equal amounts of coarse sand and fine clay. Pour water over each. Large spaces between sand grains allow water to drain quickly. Much smaller spaces in clay can hold water for longer. Real soils contain mixtures of particles, organic matter, water and air.
Roots need oxygen as well as water. If every space stays filled with water, many crops struggle. A farmer choosing a crop must consider drainage, the season of rainfall and how much water remains between showers. Black soil often develops deep cracks when it dries.
Two fields receive the same rain on Monday. One is sandy and the other has a high clay content. Which is likely to dry out sooner?
Keep the other conditions similar, including sunlight, wind and the depth of the soil. Compare only the spaces between particles.
In the sandy field more water can move down quickly through large spaces. The top layer loses moisture sooner.
The sandy field is likely to dry first. The clay-rich field generally stores more water, though some may be held too tightly for roots to use.
A soil that holds plenty of water can still be low in a nutrient a crop needs. Water storage and fertility are distinct properties.
Why can repeated heavy rain remove nutrients from the upper soil?
Water dissolves some nutrients and carries them deeper as it drains. This downward loss is called leaching.

ga15
Trace a journey through the eastern neighbourhood
A border joins two political territories. A coastline meets the sea. A landlocked country has no coastline, so goods moving from it to a seaport must pass through another country. Nepal and Bhutan are useful examples from the Himalayas.
Start in West Bengal. Nepal lies along part of its northern edge, Bhutan along another part and Bangladesh to the east. A narrow stretch of land near Siliguri connects the rest of India with its northeastern states. The geography helps explain why transport routes matter here.
A map shows a bus travelling from Kolkata to Dhaka and then to Agartala. How many times would it cross an international border?
Place Kolkata in West Bengal and Agartala in Tripura. Both cities are in India, although Bangladesh lies across the direct route between them.
Dhaka is in Bangladesh. The first part of the route therefore takes the bus from India into Bangladesh.
The second part brings it back into India. That makes two crossings even though both endpoints are Indian cities.
Looking only at the starting and ending countries misses what happens along the route. Mark each intermediate stop on the map.
Could a traveller go from Kolkata to northeastern India entirely within India?
Yes. A route through the Siliguri Corridor stays inside India and connects with Assam.
`)

  teach(`
ga16
Who wrote the rules and when did they start?
Think of a school that votes in December to use a new timetable from January. Agreeing on a timetable and beginning to follow it are separate events. The same distinction helps explain the dates attached to India’s Constitution.
The Constituent Assembly debated and adopted the text. The Drafting Committee prepared and revised the wording for that larger body to consider. A small set of provisions started on adoption. Most began later, on a date chosen to recall the independence pledge observed on 26 January 1930.
A timeline shows 1930, 1947, 1949 and 1950. Which event explains the choice of January for Republic Day?
In December 1929 the Lahore session of the Congress declared the goal of Purna Swaraj, meaning complete independence. The following 26 January was observed as Independence Day.
India gained independence in August 1947. The Constituent Assembly adopted the Constitution in November 1949.
The choice of 26 January 1950 for the main provisions to begin honoured the earlier pledge. The historical link reaches back to 1930.
The freedom struggle’s pledge came well before the transfer of power. Treating them as one event puts independence in the wrong decade.
Why do the dates of Independence Day and Republic Day differ?
Independence ended British rule in 1947. The republic began under the new Constitution in 1950.

ga17
What a court can do when a right is at risk
A writ is a formal direction issued by a court. Imagine that someone has been detained and their family cannot find out the legal basis for it. A court can ask the authority to explain why it is holding that person. This helps make personal liberty enforceable.
The writ of habeas corpus tests whether detention is lawful. Another writ, mandamus, can direct a public authority to carry out a legal duty it has failed to perform. The problem being challenged determines which remedy makes sense.
A textbook describes a court ordering an authority to justify keeping someone in custody. Which writ is being illustrated?
Identify what has happened. The person has lost the freedom to go where they wish because someone is holding them.
Ask what the court must examine. It needs to check whether there is lawful authority for that detention.
That is the purpose of habeas corpus. If the detention is unlawful, the court can order release.
A request to examine detention does not mean the court has already decided the result. The legal basis must be checked.
Can a High Court issue a writ to enforce a legal right outside the list of Fundamental Rights?
Yes. Article 226 allows High Courts to issue writs for Fundamental Rights and for other legal purposes too.

ga18
How a proposal becomes an Act
A bill is a proposed law. Its wording can change during discussion. An amendment is a proposed change to that wording. For an ordinary Union bill, members in either House can introduce the proposal, subject to the applicable rules.
Consider why agreement matters. If one House approves a rule for schools and the other approves a rule for colleges, officials would have two different instructions. Both Houses normally have to agree on the same text before it goes to the President for assent.
An ordinary bill passes the Rajya Sabha. The Lok Sabha changes one paragraph and passes the revised version. What must happen next?
Place the versions side by side. Each House has voted for a different text, even though almost every paragraph matches.
Send the revised wording back to the Rajya Sabha for consideration. If it accepts the change, both Houses have agreed.
The bill can then go to the President. With presidential assent it becomes an Act. Its provisions may begin on a date specified separately.
A vote in one House alone does not complete this process. Money Bills and constitutional amendments have special rules of their own.
Who can return a non-Money ordinary bill to Parliament for reconsideration after both Houses pass it?
The President can return it. If Parliament passes it again and presents it, the President must give assent.

ga19
How three levels of government share work
Federalism divides powers between a national government and governments of states. Local bodies bring decisions closer to villages and towns. Their responsibilities depend on powers given to them under state law. A single public service can involve work at several levels.
For example, think about a street that floods every year. The local body may maintain the drains. The state can provide funds or set engineering rules. A Union programme may help finance a larger project. Who pays for a project and who performs the work can differ.
A town needs a new drainage plan. The residents also want to vote for their municipal representatives. Which institutions fit these two jobs?
First identify the settlement. A municipality is an urban local body, while a village usually has a Panchayat.
For a local drainage plan, look for the municipal body responsible under the state’s local government law.
For the election of municipal representatives, look for the State Election Commission. Running a service and supervising an election are separate tasks.
A state assembly election takes place within a state but is supervised by the Election Commission of India. The type of election matters.
A rural voter is choosing a village Panchayat representative. Which election authority supervises this vote?
The State Election Commission, because the election is for a local body.
`)
  teach(`
ga20
How a shop can earn more while making less
Money figures combine two things, the number of items produced and their price. When either rises, total sales can rise. Economists want to know how much of the change comes from actual production. They can compare different years using the same set of prices.
Imagine an economy producing only notebooks. Set the price from the first year aside as the base price. First calculate each year’s output at that year’s prices to see its money value. Then use the base price for both years to compare the volume of output.
A workshop makes 100 notebooks at ₹10 each in year one and 90 at ₹12 in year two. Did production grow?
Year one is worth 100 × ₹10 = ₹1,000. Year two is worth 90 × ₹12 = ₹1,080 at current prices.
Use the original ₹10 price for the second year. Those 90 notebooks are worth ₹900 at base prices.
Real output fell from ₹1,000 to ₹900, a fall of 10%. The price increase had hidden the drop in production.
Comparing ₹1,080 with ₹1,000 alone would suggest 8% growth. That is the change in money value only.
What if the workshop made 100 notebooks again but charged ₹13 each?
Real output would stay the same. The extra ₹300 would come entirely from a higher price.

ga21
Why one price rise affects households differently
A price index combines many prices into one number. Each item gets a weight showing how much of a typical household’s spending it represents. For a simple picture, imagine buying the same quantities of food and bus travel each month.
A 10% rise in the price of something you buy every day can matter more to your budget than a much larger increase in something you rarely buy. Different households therefore experience different changes even when the published index is the same for everyone.
A household spends ₹800 on food and ₹200 on travel. Food costs rise by 10% and travel prices stay unchanged. How much does this basket rise?
The old cost is ₹800 + ₹200 = ₹1,000. Only the food portion changes.
Ten per cent of ₹800 is ₹80. The new food bill becomes ₹880, so the new basket costs ₹1,080.
Divide the ₹80 increase by ₹1,000. The whole basket rose by 8%, because food accounted for four fifths of the original spending.
Taking the simple average of 10% and 0% gives 5%. That would fit a basket with equal spending on both items.
If food had been just half of the original bill, what would the same increase do?
The basket would rise by 5%. Half the spending rises by one tenth and the other half stays fixed.

ga22
What a budget spends today and builds for later
Imagine a town running a public library. It pays electricity bills every month and once in a while builds a new reading room. Both payments use public money, but they serve different purposes. Budget accounts distinguish the cost of running services from spending that creates assets.
Ordinary wages, electricity and routine maintenance are examples of revenue expenditure. Building a new government-owned room is capital expenditure because the government acquires an asset. Paying back loan principal also falls on the capital side because it reduces a liability, an amount owed.
A library spends ₹60,000 on salaries, ₹10,000 on routine repairs and ₹2 lakh on a new wing. How should these payments be grouped?
Start with the recurring services. Salaries pay for current work and routine repairs keep an existing room usable.
Add these to get ₹70,000 in revenue expenditure. They keep the library operating.
The new wing adds a building asset. The ₹2 lakh spent constructing it is capital expenditure in this example.
A payment is not automatically capital expenditure because it is large. Look at what the payment changes.
Where does interest on a government loan belong?
Interest is revenue expenditure. It pays the cost of using borrowed funds and leaves the principal still owing.
`)

  teach(`
ga23
Why a bus passenger leans forward
Think about a passenger sitting on a bus that is moving along a straight road. The passenger, the seat and the bus all move together. When the driver brakes, the bus slows. The passenger’s body tends to keep moving at its previous velocity.
This tendency to resist a change in motion is called inertia. Newton’s first law says that an object at rest stays at rest, and a moving object continues at constant velocity, unless a net external force acts. A net force is what remains after combining forces with their directions.
A suitcase is pulled to the right with 18 N. The floor resists with 12 N to the left. What happens to a 3 kg suitcase?
Choose right as the positive direction. The pull is positive and the opposing force is negative.
Combine the two horizontal forces. The result is 18 − 12 = 6 N towards the right.
Divide by the mass. The acceleration is 6 ÷ 3 = 2 m/s² towards the right. Each second the rightward velocity increases by 2 m/s.
Adding 18 and 12 treats the forces as though they point the same way. Draw the directions first.
If both forces become 18 N while the suitcase is sliding, must it stop immediately?
No. With zero net force its velocity stays constant while the forces remain balanced.

ga24
Use a wall to measure the speed of sound
A sound begins with vibration. A vibrating object pushes and pulls on nearby air, producing regions of slightly higher and lower pressure. The disturbance travels onwards even though individual air particles move only a short distance back and forth.
A hard wall can reflect the disturbance towards you. When the returning sound reaches you late enough to be heard separately, you hear an echo. A time measurement starts when you produce the sound and ends when that reflected sound returns.
You clap beside a field and hear an echo 0.6 seconds later. Take the speed of sound as 340 metres per second. How far away is the wall?
Imagine the journey in two parts. Sound travels from you to the wall and then covers the same distance back.
Multiply speed by total time. The full journey covers 340 × 0.6 = 204 metres.
The wall is halfway along that journey. Divide 204 by two to find a one-way distance of 102 metres.
An answer of 204 metres uses the full path as the wall’s distance. In an echo problem the original sound and its reflection both take time.
How long would the round trip take for a wall 170 metres away at the same speed?
One second. The total path is 340 metres, and the sound travels 340 metres each second.

ga25
Why two bulbs can share voltage or current
Picture two ways of connecting components. In a series circuit, current follows one path through the first component and then the second. In a parallel circuit there is a junction where current can split, with each branch joining the same two points.
Voltage tells us the energy available per unit of charge between two points. In series, the components share the available voltage. In parallel, each branch connects across the same pair of terminals and has the full voltage across it.
Two equal 6 Ω resistors are connected in series to an ideal 12 V battery. What current flows through the second resistor?
The same charge must pass through both resistors. Add their resistances along the single path to get 6 + 6 = 12 Ω.
Divide the battery voltage by this total resistance. The current in the circuit is 12 ÷ 12 = 1 A.
The second resistor also carries 1 A. Its voltage drop is 1 × 6 = 6 V, leaving 6 V across the first.
Current is not used up by the first resistor. Energy transfers as charge passes through each resistor.
What current would each 6 Ω resistor carry if connected directly across the same battery in parallel?
Each branch would carry 2 A because each has the full 12 V across 6 Ω.

ga26
How to count the atoms in a reaction
A chemical formula is a compact count of atoms. In H₂O, the small 2 belongs to the hydrogen before it. The oxygen has no small number, so each water molecule has one oxygen atom. A number in front of a formula multiplies the whole molecule.
Ordinary chemical reactions rearrange existing atoms. The number of atoms of each element must therefore match on the two sides of a chemical equation. Balancing an equation means choosing how many molecules take part while preserving what each molecule is.
Hydrogen gas H₂ reacts with oxygen gas O₂ to form water H₂O. How many molecules of each gas make two molecules of water?
Start with the product. Two water molecules contain four hydrogen atoms and two oxygen atoms altogether.
Each hydrogen molecule supplies two hydrogen atoms. Two molecules of H₂ supply all four. One O₂ molecule supplies both oxygen atoms.
The balanced reaction uses two molecules of hydrogen and one of oxygen to form two of water. Every atom has a destination.
Changing H₂O to H₂O₂ changes the substance to hydrogen peroxide. Change the number of molecules instead of rewriting a formula.
How many oxygen atoms are present in three carbon dioxide molecules, written 3CO₂?
Six. Each molecule contains two oxygen atoms, so three molecules contain 3 × 2 atoms of oxygen.

ga27
Why a plant needs oxygen even in the dark
A seed can begin to grow under soil before it has green leaves. Where does the energy come from? The parent plant packed stored food into the seed. When enough water and warmth are available, the growing embryo can use that food.
During aerobic respiration, cells use oxygen to release energy from food. Some energy is captured in a form the cells can use for growth. Once green leaves develop in the light, photosynthesis makes new sugars from carbon dioxide and water.
Two groups of identical seeds have warmth and moisture. One group sits on damp cotton exposed to air. The other is completely submerged in stagnant water. Why might the first grow better?
Both groups can absorb water. Before leaves appear, the seeds can draw on food stored inside them.
Air spaces in the damp cotton allow oxygen to reach the seeds. Oxygen reaches submerged seeds more slowly and may become scarce.
For seeds that need plenty of oxygen, respiration and growth can continue more readily in the damp cotton.
Assuming that every plant gets all its energy directly from light misses how seeds use stored food and how cells work overnight.
What gas can a green plant release through respiration during the night?
Carbon dioxide. Its cells continue breaking down food even when there is too little light for photosynthesis.

ga28
Follow a bite of rice into the blood
Rice contains a great deal of starch, a long chain assembled from smaller sugar units. The body has to break the chain into absorbable pieces. Enzymes help specific chemical reactions happen quickly enough inside the body.
Chewing breaks a mouthful into smaller pieces. Saliva contains amylase, an enzyme that begins breaking down starch. Farther along, enzymes in the small intestine finish producing simple sugars such as glucose. The intestinal wall has many tiny projections called villi.
Why would thousands of tiny projections help the intestine absorb a meal better than a smooth tube of the same length?
Picture a flat sheet and a second sheet folded into many small ridges. The folded sheet can fit much more material into the same length.
Villi increase the area where digested nutrients meet the lining. Small blood vessels inside each villus carry absorbed glucose away.
More contact area and a nearby blood supply allow efficient absorption. The blood can then transport glucose to other organs.
Digestion changes large food molecules into smaller ones. Absorption means those smaller substances cross the intestinal lining. They are separate processes.
Why can chewing help digestion even before enzymes have done much work?
It creates smaller pieces with more exposed surface, giving enzymes more places to act.

ga29
What happens when one link disappears?
An ecosystem contains living things and their physical surroundings. A food web connects many feeding relationships. A grasshopper might be eaten by a frog or by a bird, and a bird might also eat seeds. This makes the effects of a change less predictable than a simple chain suggests.
Start with one link at a time. If a predator becomes scarce, more of its prey may survive. That larger prey population may then eat more plants. A change in animals can therefore affect plants even when those animals never eat plants themselves.
In a field, owls eat mice and mice eat grain. Suppose the owl population falls while other conditions stay similar. What might happen to stored grain?
Begin with the direct effect. Fewer owls may mean fewer mice are caught.
If more mice survive and reproduce, more animals will search for food in the field and stores.
Grain losses could increase. The owls influence how much grain survives through their effect on mice.
A food web gives a likely direction, not an exact count. Other predators, disease or a shortage of shelter can also affect mouse numbers.
Why do fungi matter to a field even if they never catch a live animal?
Many fungi break down dead material and release nutrients that plants can absorb again.

ga30
What happens to sunlight after it reaches Earth?
Earth receives energy from sunlight. Some is reflected towards space. The ground and oceans absorb much of the rest and warm up. A warm surface gives off energy in a form of invisible radiation called infrared.
Certain gases in the atmosphere absorb some of this outgoing infrared energy and emit it in different directions. Some returns towards the ground. This natural greenhouse effect helps keep Earth warm enough for life. Adding more long-lived greenhouse gases changes how quickly energy can escape at the original temperature.
Imagine a model planet absorbing 100 units of energy each day and releasing 100. What happens if it begins releasing only 97 units a day at first?
At the start, energy entering and leaving matches. The amount stored stays steady.
After the change the planet gains 100 − 97 = 3 units each day at that initial temperature.
The planet warms. A warmer surface emits more infrared radiation, so the system can eventually reach a new balance at a higher temperature.
An energy imbalance can change average climate over time. It does not require every town to be hotter on every single day.
Why does a snowy surface usually absorb less sunlight than dark soil in the same sunshine?
Snow reflects a larger share of incoming sunlight, leaving less energy to warm the surface.

ga31
Why an orbiting satellite keeps falling
Imagine throwing a ball horizontally from a tall tower. Gravity pulls it down while its original motion carries it forwards. Throw it faster and it travels farther before reaching the ground. Now imagine doing this high above most of the atmosphere.
At the right speed the curved Earth falls away beneath the moving object as quickly as gravity bends its path downwards. The object keeps falling around Earth. This is an orbit. Gravity is essential to this motion, including at the height of a space station.
An astronaut releases a pen inside an orbiting spacecraft. Why does the pen appear to float beside the astronaut?
Before release, the pen, astronaut and spacecraft all travel around Earth together at nearly the same speed.
After release, Earth’s gravity still acts on the pen. It also pulls on the astronaut and the spacecraft by nearly the same amount per kilogram.
They fall together, so the pen hardly moves relative to the astronaut. This shared free fall produces the feeling of weightlessness.
Floating does not establish that gravity has disappeared. Without gravity, a moving satellite would leave its curved path.
A camera repeatedly photographs a large region from above the Moon. Is that task better suited to an orbiter or a surface rover?
An orbiter. It can pass above different areas while a rover examines a small patch from ground level.
`)
  teach(`
ga32
How to read numbers in a news report
When a report gives a number, first find the noun that follows it. People, awards, rupees and years are different units. A single award can recognise two people working together. An allocation can cover several years of spending.
The 2026 Padma list included two joint awards. Each counted once in the official total. In a separate announcement, the proposed Biopharma SHAKTI funding covered five years. Both reports require you to find out exactly what is being counted before comparing numbers.
The official announcement lists 131 awards, including two for pairs. How many individuals does that represent if everyone else receives one award alone?
Remove the two joint entries from the award count. That leaves 129 individual entries.
Each of the two joint entries covers two people. Together those entries represent four people.
Add 129 and four to get 133 people represented. The number of awards remains 131 because each pair shares one award.
Adding four directly to 131 counts the two joint entries twice. Replace each shared entry with its two recipients.
What would a ₹10,000 crore five-year proposal average per year if spread evenly?
₹2,000 crore. Divide the full proposal by five. The average alone cannot tell us how much was actually spent in any given year.

ga33
Read a cricket score without knowing the jargon
A team batting first tries to score runs. The other team then tries to pass that score. A wicket in a team score records a batter being dismissed. An over consists of six valid deliveries. In a full uninterrupted T20 innings a team normally has up to 20 overs.
In the 2026 men’s final, the scorecard showed India at 255/5 after 20 overs. Read this aloud as two hundred and fifty-five runs for the loss of five wickets. The slash separates different quantities. It does not ask you to divide them.
What did New Zealand have to score to win outright, and what average number of runs per over would that require across 20 overs?
A total of 255 would equal India’s score. To go ahead, the chasing side needed one more run.
The target was therefore 256 runs. Spread it over the full 20 overs available at the start of the chase.
Compute 256 ÷ 20 = 12.8 runs per over. This is an average. Individual overs can yield different whole numbers of runs.
A scorecard entry of 12.3 overs means 12 complete overs and three valid balls. Three balls make half an over.
How many valid balls have been delivered after 10.4 overs?
Sixty-four. Ten full overs make 60 balls and the final four add four more.

ga34
Why a Moon trip can end without a landing
Space reports often describe a launch, a flyby, an orbit or a landing. A launch sends the spacecraft on its way. A flyby takes it past another body. An orbiter remains on a path around that body. A lander must slow enough to reach the surface safely.
Artemis II used a path called a free return. The route was chosen so that the gravity of Earth and the Moon helped bring the crew back towards Earth after passing the Moon. It allowed a crew to test systems far from home without descending to the lunar surface.
A report says astronauts viewed the Moon’s far side through a window and later returned to the Pacific Ocean. Does that establish a Moon landing?
Separate the viewing point from the place viewed. A person inside a spacecraft can see terrain from thousands of kilometres away.
Check which surface the vehicle reached. A Pacific splashdown describes a return to Earth.
For Artemis II, the lunar encounter was a flyby. Seeing the far side and returning to Earth fit that path.
A journey around the Moon can curve back towards Earth without completing repeated lunar orbits.
Why is the term “free return” compatible with a powerful rocket launch?
The rocket first provides the energy to reach the correct path. Free return describes how gravity helps shape the journey back.

ga35
How to compare energy savings fairly
A factory that uses less electricity may have improved its machines, or it may simply have produced fewer goods. Energy efficiency describes the useful output obtained for a given amount of energy. To compare two months fairly, first choose a unit of useful output.
The 2026 awards recognised conservation efforts. Imagine evaluating a textile mill for a classroom version of such an award. The mill records electricity in kilowatt-hours and cloth in metres. Dividing energy by cloth length tells you how much electricity goes into each metre.
In May a mill uses 1,000 kWh for 500 metres. In June it uses 1,080 kWh for 600 metres of similar cloth. Has its energy efficiency improved?
For May divide 1,000 by 500. Each metre required 2 kWh on average.
For June divide 1,080 by 600. Each metre required 1.8 kWh, a saving of 0.2 kWh per metre.
Divide the saving of 0.2 by the old figure of 2. Energy per metre fell by 10%, even though total electricity use rose.
The total and the amount per unit answer different questions. An efficiency gain can occur during a period of growing production.
At the old rate, how much electricity would 600 metres have used?
1,200 kWh. Multiplying 600 metres by 2 kWh per metre shows that the new process saved 120 kWh for that output.

ga36
Why a country without a coast joins a Bay of Bengal group
Regional cooperation means countries working together on tasks that cross borders. Think about a producer in Nepal sending goods by sea. The goods need a road or railway through another country, access to a port and paperwork accepted along the route.
BIMSTEC links countries around the Bay of Bengal and their neighbours. Its permanent secretariat was established in Dhaka in 2014. A secretariat is an office that helps coordinate meetings, records and continuing work between the member governments. It can remain in one place while leaders meet elsewhere.
A student labels Bangkok, Dhaka and Kathmandu on a map. Which name belongs beside each organisation’s office and which records an earlier event?
The 1997 founding declaration for the initiative that became BIMSTEC was signed in Bangkok. This is an event location.
The permanent BIMSTEC office is in Dhaka, Bangladesh. Mark this separately from the city of the declaration.
The SAARC office belongs in Kathmandu, Nepal. The map now shows two organisational offices and one founding event.
A capital that hosted a summit might have no permanent office for that organisation. Read whether the question asks where a meeting happened or where staff work.
Why could easier transport through India matter to both Nepal and Bangladesh?
Road and rail routes across India can link landlocked Nepal to Bangladeshi markets and ports. Cooperation can reduce delays along that route.
`)
  teach(`
pc1
Follow a letter from a key to the screen
A computer processes instructions much smaller than everyday requests. “Write my name” could involve waiting for a key, identifying that key, choosing a character, storing the character and drawing a shape on the display. Different pieces of hardware and software share the work.
The keyboard reports which key changed. Windows and the active application interpret that event using information such as the keyboard layout and the Shift key. The application holds the text in working memory. Display hardware helps turn the chosen letters into visible dots called pixels.
You type a capital A in a blank document and see it on the screen. Which stages had to work, and what is still uncertain?
The keyboard captured the key presses. The operating system passed the input to the application receiving keyboard events.
The program interpreted the input and updated its document in memory. The display system drew the letter using the selected font.
Seeing the A confirms that input, processing and display occurred. You still need to check whether the document has been saved to lasting storage.
The monitor shows the result. Replacing the screen would not normally recover a document that was never saved.
Could the same computer display the word “hello” without receiving any keyboard input at that moment?
Yes. A program can read stored text from a file and display it using the same processing and output stages.

pc2
Choose a connection by following the information
A peripheral is a device connected to a computer to extend what it can do. Think about the direction in which useful information travels. A microphone sends a voice to the computer. Headphones carry sound from the computer to your ears.
One object can contain several peripherals. A headset includes a microphone and speakers. A multifunction office machine may print, scan and copy. A single cable may carry information in both directions. The shape of a connector alone does not tell you which direction the data will travel.
A learner attends a video class using a laptop, an external webcam and a headset. Which parts provide input and which provide output?
Trace the learner’s face and voice. The camera captures an image and the microphone captures sound, making both input devices.
Trace the teacher’s explanation. The laptop screen shows the video and the headphones play the sound, making both output devices.
The headset as a whole handles both directions. Its microphone and speakers have different jobs even if they share a USB connection.
A device’s physical location gives few clues. A camera built above the screen still sends information into the computer.
A barcode reader sends a product code to a billing program. Which category fits?
Input. It captures information from an external label and supplies the code to the program.

pc3
Why free disk space and free RAM are different
Imagine studying at a small desk beside a large cupboard. The cupboard holds many books, but only a few can lie open at once. Storage holds your files between sessions. RAM holds much of the information your running programs need right now.
When many programs compete for RAM, the operating system may move less active data to a file on storage. Bringing it back takes longer than reading it directly from RAM. This helps explain why a computer can feel slow even with a lot of free space on its drive.
A computer has 8 GiB of RAM. The system and background apps use 3 GiB. Each large project needs another 2 GiB. How many fit in the remaining RAM?
Subtract the amount already in use. There are 8 − 3 = 5 GiB available in this simplified example.
Two projects consume 4 GiB, leaving 1 GiB. Opening a third would require another 2 GiB.
Two fit fully in the remaining RAM. A third would bring the total requirement to 9 GiB and create a shortage of 1 GiB.
Deleting an old video can free disk space. It will not increase the amount of RAM installed.
What happens to a saved video when you close the player?
Working memory can be released, but the saved file remains on storage for the next session.

pc4
Recover yesterday’s version of a file
A backup can help with two different problems. One is losing the physical device. The other is accidentally replacing good work with an unwanted change. A second location protects against some device failures. Version history protects older states of a changing file.
Imagine keeping one notebook and copying every page onto another notebook each evening. If you also copy every mistaken deletion over the old pages, both notebooks can end up with the same mistake. Keeping several dated copies lets you go back further.
On Tuesday afternoon a learner deletes a paragraph and saves the document. The change immediately syncs to a second device. Which copy should the learner recover?
Find the last time the paragraph was known to be present. Suppose a Tuesday morning backup includes the full text.
The second device has already received the afternoon change. Opening its current copy would show the same missing paragraph.
Restore the morning version under a separate name. Check the paragraph, then copy it into the current document so later work is preserved.
Restoring an old file over the latest copy can remove useful changes made since the backup. Comparing two versions first avoids this loss.
Why keep a separate backup away from the laptop bag?
One theft or accident could affect the laptop and a drive carried beside it. A separate location reduces that shared risk.

pc5
How a folder address points to one file
Think of a drive as a building. Inside it are folders, and each folder can contain more folders or individual files. A path records the route from a starting point to an item. A full path begins at a known root such as a drive.
A filename tells you what the item is called. The extension at the end helps Windows choose an application to open it. Two files can share a name when they sit in different folders. The complete path tells the operating system which one you want.
Inside Documents, the folders January and February each contain a file called Notes.docx. You edit only the February file. What should happen to January?
Picture Documents branching into two folders. Each branch leads to a separate document even though both names are identical.
Follow the February branch, open its file and save an edit. The program writes to that selected location.
Assuming these are separate ordinary files, January stays unchanged. The path to its copy goes through a different folder.
A recent-files list may show two identical names. Check the location before deciding that one entry is a spare copy.
What part changes if you move the January document into a new Archive folder without renaming it?
Its path changes because the containing folder changes. Its filename and Word document format can stay the same.

pc6
What changes when you cut and paste
The clipboard lets one part of a program pass information to another part or to another application. A selection tells the program which content to act on. The insertion point, usually a blinking vertical line in an editor, tells it where pasted text will go.
In a text editor, cutting removes the selected words immediately and places them on the clipboard. In File Explorer, cutting a file usually marks it for a move that finishes when you paste into a different folder. The visible behaviour depends on what you selected.
A sentence reads “We revise daily after lunch.” You want “We revise after lunch daily.” How can you move the word without retyping it?
Select the word daily with the space before it. Press Ctrl + X. The sentence now reads “We revise after lunch.”
Click immediately before the full stop. This puts the insertion point after the final word.
Press Ctrl + V. The space and word arrive together, giving “We revise after lunch daily.” The original occurrence has already been removed.
Selecting only the letters can leave two spaces at the old location and join two words at the destination. Include the appropriate space.
What if you copy the word instead of cutting it and then paste once?
The original remains and a second copy appears. Copying is useful when you want repeated text.
`)

  teach(`
pc7
Turn lesson headings into a table of contents
Large bold text looks like a heading to a human reader. Word also needs a way to recognise a heading’s place in a document. A style is a named collection of formatting and structural information. Heading 1 marks a main section and Heading 2 usually marks a subsection.
Once Word understands that structure, it can collect headings into a table of contents and show where each section starts. If a chapter moves, you can update the table instead of calculating new page numbers yourself.
A revision guide has two chapters, History and Geography. Rivers and Climate belong under Geography. How should you format them for an automatic contents page?
Select History and Geography one at a time and apply Heading 1. They belong at the same level.
Apply Heading 2 to Rivers and Climate. Their lower level shows that they sit inside the Geography chapter.
Place the cursor near the beginning and choose an automatic Table of Contents from References. Check the indentation and update the table after edits.
Making a normal paragraph bold changes its appearance. It may remain absent from an automatic table that uses heading styles.
You rename Rivers to Indian Rivers. Should you update only the page numbers?
Update the entire table. Its heading text has changed even if the chapter stayed on the same page.

pc8
Why a blank score differs from zero
A worksheet cell can contain a number, text, a formula or nothing at all. A formula is a calculation that Excel performs using the values it finds. Referencing cells lets a result change when someone edits one of the original entries.
Suppose a missed test is still waiting to be taken. Leaving its cell empty says the result is unknown. Entering zero records an actual numeric result. Functions that count or average scores need to distinguish these situations.
Three test cells C2, C3 and C4 contain 12, a blank and 18. How does the class average change when C3 is replaced with zero?
With the blank cell, =COUNT(C2:C4) returns 2. The two available marks add to 30, so =AVERAGE(C2:C4) gives 15.
Enter 0 in C3. The total remains 30, but there are now three numeric entries.
Excel divides 30 by 3 and shows 10. The average falls because the same total is spread across an extra result.
Looking only at SUM can hide the difference. Both sets of scores have the same total but a different count.
If C3 contains the text Absent, what will COUNTA and COUNT report for this range?
COUNTA gives 3 because all three cells contain something. COUNT gives 2 because only two entries are numbers.

pc9
Build a multiplication table with mixed references
In a copied Excel formula, an ordinary reference moves with the formula. A dollar sign before a column letter keeps that column fixed. A dollar sign before a row number keeps that row fixed. These controls work independently.
Imagine making a grid with numbers down its left edge and across its top. Every answer needs the left heading from its own row and the top heading from its own column. One formula can fill the whole grid if it knows which direction each heading may move.
Cells A2 and A3 contain 4 and 5. Cells B1 and C1 contain 6 and 7. What formula in B2 can be copied across and down?
For the left heading use $A2. Every copy must stay in column A, but moving down should change the row.
For the top heading use B$1. Every copy must stay in row 1, but moving right should change the column.
Enter =$A2*B$1 in B2 to get 24. Copied diagonally to C3, it becomes =$A3*C$1 and gives 5 × 7 = 35.
Locking every letter and number would make each copy use the same pair of headings, repeating 24 everywhere.
What will the copy in C2 display?
It uses A2 and C1. The row still contributes 4 while the new column contributes 7, giving 28.

pc10
Prepare one slide deck for two audiences
PowerPoint stores a presentation as an ordered collection of slides. Normal view lets you edit one slide closely. Slide Sorter shows small previews together so you can compare the sequence and move whole slides. Slide Show displays the presentation to the audience.
Some information belongs in a talk only when time permits. Hiding a slide keeps its contents in the file but skips it during the usual sequence. You can show it again later. Speaker notes serve a different purpose by holding reminders for the presenter.
A teacher has six slides. Slide four contains an extra example for a long class. How can the teacher prepare a short talk without losing that example?
Open Slide Sorter or use the thumbnail list. Locate the fourth slide by reading its title and checking its preview.
Select Hide Slide for that slide. The file still contains all six slides.
Play from the beginning and move forward normally. The sequence goes from slide three to slide five, giving five visible slides.
Hiding content is unsuitable for keeping it confidential. Anyone receiving the editable presentation can inspect the hidden slides.
Where should the teacher put a reminder to ask the class a question without adding text to the visible slide?
Use the speaker notes. In a correctly configured Presenter View the teacher can read them on a separate screen.
`)
  teach(`
pc11
How a search result differs from a downloaded file
Imagine looking up a textbook in a library catalogue. The catalogue can tell you which shelf to visit. A search engine works similarly by keeping an index of web pages. The link it returns gives your browser the address to request from the website.
A bookmark saves that address for a later visit. A download saves a copy of the file itself. These choices behave differently when the original website changes its content or you study somewhere without an internet connection.
A learner bookmarks a PDF and also saves a copy in Downloads on Monday. The publisher replaces the PDF at the same address on Friday. What will the learner see?
The file in Downloads contains the data saved on Monday. Replacing the publisher’s file does not automatically edit that independent copy.
The bookmark still points to the same address. When the browser fetches the latest version from the publisher, it receives Friday’s document.
The two versions can therefore differ. Compare the issue date inside the documents before using one as a source.
A browser may keep a temporary copy called a cache to load pages faster. A cached page is not a dependable offline archive.
Which option allows you to read a PDF on a train without mobile data?
Save the complete file in advance and check that it opens locally. A bookmark alone stores only the address.

pc12
Follow an email from one mailbox to another
When you type an email, you are preparing a message inside an application. A mail server is a computer service that accepts, stores or forwards mail. After you send a message, it may pass through several servers before reaching the recipient’s mailbox.
A message waiting to be sent may sit in the Outbox. A copy in Sent usually means the sending service accepted the message. The recipient might still receive it later, find it in a spam folder or never receive it if delivery fails.
A student sends a form while the laptop is offline. The message stays in Outbox. The teacher sees nothing. Where has the process stopped?
The student has finished composing the message and pressed Send. It has moved beyond the ordinary draft stage.
The application has no connection to submit the queued message to the outgoing service. The attachment may still exist only on the laptop.
Once connected, the student should check that the queue clears and look for any delivery error. Until then the teacher may have nothing to open.
An entry in Sent is not proof that another person has read the message. Submission, delivery and reading happen separately.
If an address contains a typing error, what might the sender receive?
A delivery failure notice may return if the mailbox does not exist. Recheck the intended address before resending.

pc13
Why Wi-Fi can work while the internet is down
A Wi-Fi connection links your device to a nearby wireless access point. Your home router usually provides that access point and also connects the home network to an internet provider. Those two connections can work or fail separately.
When you open a website, data travels in small units called packets. A packet carries addressing information that helps network equipment send it onwards. A local printer can receive packets from your laptop without those packets leaving the home network.
A laptop can print over Wi-Fi and transfer a file to another computer in the same room, but several online sites fail on every device. What have you established?
The laptop and printer can communicate locally. That gives evidence that the local wireless connection is working.
The websites require additional steps, including looking up names and reaching other networks through the router and internet provider.
The trouble could be in one of those shared services. A working Wi-Fi symbol alone cannot establish that the internet connection is available.
A browser failure on just one device suggests a different starting point from a failure on every device. Compare the symptoms before blaming one component.
Would connecting a laptop to the same router with an Ethernet cable guarantee internet access during a provider outage?
No. The cable changes the local connection. Both routes still depend on the provider for internet access.

pc14
Why an extra sign-in check helps
Authentication is how a service checks that the person signing in is allowed to use an account. A factor is a type of evidence. A password is something you know. A registered security key is something you have. A fingerprint is something you are.
Multi-factor authentication combines different types of evidence. This means that someone who learns a password may still lack what is needed to sign in. A password and a second secret question both rely on knowledge, so they belong to the same factor category.
An account sends a sign-in approval request to your registered phone while you are reading a book. You have made no sign-in attempt. What should you do?
Look at the purpose of the message. It is asking you to authorise a new sign-in, even though you never started one.
Decline the request. Approving an unexpected prompt could let someone else complete a sign-in.
Open the official account settings independently. Review recent activity, change a potentially exposed password and follow the provider’s security guidance.
Repeated prompts do not make a request trustworthy. Approve only a sign-in you initiated and can identify.
Would requiring a password and the name of a favourite teacher count as two different factor types?
No. Both are pieces of knowledge. A registered physical security key would supply a different kind of evidence.

pc15
Read a bank statement from your own point of view
A transaction is a recorded movement of money. In a savings account statement, a credit adds money to your balance and a debit takes money out. The opening balance is the amount at the beginning of the period. The closing balance is what remains after the recorded movements.
A payment app may also show a transaction as pending while its final status is being determined. A reference number helps identify the exact payment when checking it with the bank. Keep that reference separate from private information such as a PIN.
An account opens with ₹1,200. The statement shows a ₹350 debit, a ₹100 credit and a ₹50 debit. What should the closing balance be?
Begin with ₹1,200 and take away the first debit of ₹350. The balance falls to ₹850.
Add the ₹100 credit to reach ₹950. The final debit removes another ₹50.
The closing balance is ₹900. You can check by combining ₹400 in debits and ₹100 in credits for a net fall of ₹300.
An image sent by someone else is weak evidence of a transfer. Verify a credit in your own bank’s official app or statement.
A ₹200 debit is later reversed by a matching ₹200 credit. What is the net change from those two entries?
Zero. The credit restores exactly what the debit removed, assuming there were no separate charges.
`)
})()
