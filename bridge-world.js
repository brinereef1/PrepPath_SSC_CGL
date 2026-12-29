;(()=>{
function section(subject,first,material){
 material.trim().split(/\n\s*\n/).forEach((set,i)=>{
  const [heading,body,mcq]=set.split('\n').map(x=>x.trim())
  bridge(subject+(first+i),heading,body,mcq.split('|'))
 })
}
section('ga',1,`
Which way does an ancient timeline run?
BCE means Before the Common Era. A larger BCE number takes you further back in time. Imagine counting down towards the beginning of the Common Era, abbreviated CE. A house built in 2500 BCE is older than one built in 2100 BCE. Both dates fall within the mature Harappan period. A period describes a stretch of time, while a site such as Harappa describes a place. A single site may preserve remains from several periods.
An archaeologist dates a Harappan drain to about 2300 BCE. Which date is 200 years later?|2100 BCE|2500 BCE|2300 CE|2100 CE|Count towards the start of the Common Era. Subtracting 200 from 2300 gives 2100 BCE.

How oral teachings reached later generations
A hymn is a poem of praise. Generations of people memorised and recited Vedic hymns before they were preserved in writing. Centuries later, teachers such as the Buddha and Mahavira addressed listeners in spoken languages familiar to their audiences. The word sermon means a talk giving religious or moral instruction. In Buddhist tradition, enlightenment describes the Buddha’s insight at Bodh Gaya. His first sermon at Sarnath was the next step, sharing what he had understood.
Which event fits the description “sharing a new understanding with listeners” in the traditional account of the Buddha’s life?|The first sermon at Sarnath|Enlightenment at Bodh Gaya|The conquest of Kalinga|The founding of Pataliputra|A sermon is a teaching addressed to listeners. Sarnath is associated with that first public teaching.

What can a poem about a king tell us?
A prashasti is a text praising someone. Harisena composed the Prayaga Prashasti to celebrate the Gupta king Samudragupta. A poet serving a ruler has a reason to highlight victories and leave out failures. A historian can still use names and places in the poem, then compare them with coins or inscriptions from elsewhere. Sangam poetry offers a different window on the past, with scenes of love, war and everyday life in early Tamil society.
Who composed the Prayaga Prashasti, and whose achievements did it celebrate?|Harisena wrote about Samudragupta|Samudragupta wrote about Ashoka|Ashoka wrote about Harisena|Kalidasa wrote about Chandragupta Maurya|Harisena was the author of the praise text. Samudragupta was the ruler he praised.

Why two empires can appear in the same century
A timeline for Delhi records who controlled Delhi. Other kingdoms could rule elsewhere at the same time. The Delhi Sultanate began in 1206 and lasted until 1526. Vijayanagara rose in the south in the 1300s, while sultans still governed Delhi. Trace the Tungabhadra river to Hampi to keep the two regions apart. The victory of Babur at Panipat changed the ruler in Delhi and opened a new chapter in northern India.
Which pair of powers existed in different parts of India during the 1400s?|Delhi Sultanate and Vijayanagara|Mauryas and Mughals|Guptas and East India Company|Delhi Sultanate and Mauryas|The 1400s fell within the Delhi Sultanate period. Vijayanagara had already risen in the south by then.

How a trading company became a government
A trading company normally pays for goods, moves them and sells them. Collecting land revenue gave the East India Company another source of money. After the grant of Diwani in 1765, it could use revenue collected in eastern India towards local purchases and the cost of governing. The Company also maintained armies. A sepoy was an Indian soldier in such an army. In 1857, sepoys at Meerut rebelled, and the uprising spread to several regions.
What new power did the 1765 Diwani grant give the East India Company in Bengal, Bihar and Orissa?|Collecting revenue|Appointing the British monarch|Printing the first Vedas|Transferring administration to the Crown|Diwani included revenue collection. The transfer to Crown government came much later, in 1858.

How changing a law differs from changing a government
Social reformers tried to change practices affecting daily life. Ishwar Chandra Vidyasagar, for example, argued that Hindu widows should be allowed to remarry. A law passed in 1856 gave legal recognition to such marriages. A national movement could seek a different goal, such as ending colonial rule. In 1942 Gandhi used the words “Do or Die” to urge determined action during Quit India. The demand then concerned who should govern the country.
Which pair places a campaign for social reform before a movement for independence?|Widow remarriage campaign, then Quit India|Quit India, then widow remarriage campaign|Dandi March, then Swadeshi in Bengal|Quit India, then the first Congress session|Vidyasagar’s campaign led to a law in 1856. Quit India called for the end of British rule in 1942.

How to recognise a tradition from the setting
A folk dance can be part of local celebrations such as harvest festivals. Classical dance forms often have a detailed teaching tradition in which students learn particular steps, expressions and gestures. Assam gives a useful comparison. Bihu is associated with community celebrations. Sattriya developed in sattras, religious institutions where performance helped tell devotional stories. In Kerala, Kathakali performers can communicate character and emotion through dramatic make-up, gestures and facial expressions.
A programme from Assam describes a community dance for a seasonal celebration. Which form best fits the description?|Bihu|Sattriya|Odissi|Kathakali|Bihu is associated with seasonal festivities in Assam. Sattriya shares the state but has roots in the sattras.

Read the difference between a temple and a painting
A shrine is a sacred place. The sanctum is the innermost part of a temple, often housing the main deity. At Konark in Odisha, the Sun Temple was designed to resemble the chariot of Surya, the Sun god. Carved stone wheels help you recognise it. A mural is a painting on a wall or ceiling. At Ajanta in Maharashtra, scenes painted on cave walls offer a very different clue from Konark’s stone carvings.
A travel note describes enormous carved chariot wheels at a temple dedicated to Surya. Which monument does it describe?|Konark Sun Temple|Sanchi Stupa|Ajanta caves|Great Bath of Mohenjo-daro|Surya and the stone chariot wheels identify the Sun Temple at Konark in Odisha.

What does a team trophy measure?
An individual match and a team competition can happen together. In a team badminton event, one country may face another in a series of matches called a tie. Singles puts one player on each side. Doubles puts two players on each side. A country can win the tie even when one of its singles players loses. In this setting the word tie names the whole contest between teams. It does not imply equal scores.
In a five-match team contest, each win counts equally. A team wins both doubles matches and one of three singles. What is the team result?|It wins 3–2|It loses 2–3|The result is a draw|Only the singles results count|Two doubles wins plus one singles win make three wins. The other team won the remaining two.
`)
section('ga',10,`
Why 82°30′ means 82 and a half degrees
Imagine dividing a degree of longitude into sixty equal parts. Each part is called a minute of arc and is written with the mark ′. So 30′ is 30/60 of a degree, or half a degree. This is an angle. To find the time difference, use the separate fact that one degree corresponds to four minutes of mean solar time. Half a degree therefore corresponds to two minutes on a clock.
Two towns differ in longitude by 1°30′. What is the difference in their local mean solar times?|6 minutes|4 minutes 30 seconds|30 minutes|90 minutes|The angular separation is 1.5 degrees. Multiply by four minutes per degree to get six minutes.

How moving plates can raise a mountain
Earth’s rigid outer shell is broken into huge pieces called tectonic plates. They move very slowly. Push a flat piece of paper towards a wall and notice how it buckles. In a similar way, when continental plates converge, pressure can fold and thicken the rocks along their edges. This helped raise the Himalayas. A plateau, in contrast, is an elevated region with a relatively level surface over a large area.
Two continental plates move towards each other. Which process best explains folded rock layers at their meeting point?|Compression|Deposition by a river|Evaporation from a lake|Chemical dissolution|The rocks are squeezed as plates converge. Compression can bend the layers into folds.

Trace a river from its source to its mouth
The source is where a river starts. Water flows downhill towards its mouth, where it enters another water body. At a confluence two rivers join. Near a coast, a river carrying sand and mud may slow down and drop its load. Repeated deposits can build new land. The flow may then divide and find paths around those deposits. On an Indian map, many large east-flowing peninsular rivers build deltas beside the Bay of Bengal.
Which pair of rivers both empty into the Bay of Bengal?|Krishna and Godavari|Narmada and Tapi|Tapi and Kaveri|Narmada and Mahanadi|Krishna and Godavari both flow east. Each other pair includes at least one river that reaches the Arabian Sea.

Why a wind named northeast can bring rain from the sea
Winds are named for the direction they come from. A northeast wind blows towards the southwest. Follow its path over the Bay of Bengal towards southeastern India. It can pick up moisture along the way and bring rain to the Coromandel Coast, which includes much of the Tamil Nadu coast. This helps explain why October to December is such an important rainfall period there, even as the summer monsoon retreats elsewhere.
How can a northeast wind bring substantial rainfall to coastal Tamil Nadu?|It gains moisture over the Bay of Bengal|It always comes straight from the western desert|It loses all its moisture inland|It blows from southwest to northeast|A wind arriving from the northeast can pass over the Bay of Bengal, gain moisture and carry it to the Coromandel Coast.

Why black cotton soil cracks in summer
Regur is another name for black soil. In parts of the Deccan, weathering of volcanic rocks helped form this clay-rich soil. Its tiny particles hold water, and the soil can become sticky after rain. When it dries, the clay shrinks and deep cracks open. That ability to retain moisture helps crops such as cotton between showers. A soil name describes the ground. Kharif and rabi describe crop seasons.
A farmer describes dark clay that turns sticky after rain and develops large cracks in summer. Which soil fits best?|Regur|Loose desert sand|Laterite|Sandy beach soil|The clay in regur holds water and shrinks as it dries. Black cotton soil is another name for it.

Land borders and water crossings
A landlocked country has no coastline. Nepal and Bhutan are landlocked, even though rivers from their mountains eventually reach the sea. An island country is surrounded by water. A strait is a narrow stretch of water separating land areas and connecting larger bodies of water. Picture travelling from Tamil Nadu towards Sri Lanka across the Palk Strait. By contrast, a traveller going from West Bengal into Bangladesh can cross a land border.
Which pair consists of an island neighbour of India followed by a landlocked neighbour?|Sri Lanka and Nepal|Bhutan and Sri Lanka|Nepal and Maldives|Bangladesh and Myanmar|Sri Lanka is an island country. Nepal has no coast. The order of the two descriptions matters here.

How a draft becomes an adopted constitution
Think of a class writing rules for a club. A small group prepares a draft, then all the representatives discuss and decide on its wording. India’s Drafting Committee, chaired by B. R. Ambedkar, prepared the constitutional draft for the Constituent Assembly to consider. The Assembly debated and adopted the Constitution. The Preamble is its opening statement of purpose. An amendment is a formal change made later, such as the changes to the Preamble in 1976.
Which body debated and adopted the Constitution prepared through the drafting process?|Constituent Assembly|Finance Commission|Election Commission of India|Central Board of Direct Taxes|The Drafting Committee prepared the text. The Constituent Assembly considered it and adopted the Constitution in 1949.

Who has the responsibility in the question?
An article is a numbered provision in the Constitution. A part groups related articles together. Two provisions may address the same concern from different angles. Article 48A asks the State to work towards protecting the environment. Article 51A(g) sets out a duty for citizens to protect and improve the natural environment. An exam question about forests may point to either. Look for whether the actor is a public authority or an individual citizen.
Which option pairs environmental protection with the citizen’s constitutional duty?|Article 51A(g)|Article 48A|Article 14|Article 32|The environmental duty of a citizen is in Article 51A(g). Article 48A addresses the State under the Directive Principles.

Who has the last word on a Money Bill?
A bill is a proposed law. A Money Bill deals exclusively with specified financial matters such as imposing a tax and related provisions. The Speaker of the Lok Sabha decides whether a bill qualifies as a Money Bill. Once it passes the Lok Sabha, the Rajya Sabha may suggest changes. The Lok Sabha may accept or reject those recommendations. If it receives no response within fourteen days, the bill is treated as passed by both Houses.
The Rajya Sabha recommends changes to a Money Bill within the permitted period. What may the Lok Sabha do?|Accept or reject the recommendations|Accept every recommendation automatically|Cancel the bill automatically|Wait for the Finance Commission to vote|The Rajya Sabha has a recommending role for Money Bills. The Lok Sabha decides which recommendations to accept.

What gets shared in a federation?
A federation divides government responsibilities across levels. In the Constitution, a list of subjects tells you which legislature generally has power to make laws on each matter. A Concurrent List subject allows both Parliament and state legislatures to make laws. Sharing tax revenues is a different task. The Finance Commission advises on distribution of certain public funds. The Comptroller and Auditor General examines public accounts, helping legislatures check how money was used.
Which institution is most relevant when the question asks about auditing government expenditure already incurred?|Comptroller and Auditor General|Election Commission of India|Finance Commission|State Election Commission|Auditing examines what happened to public money. Recommending its distribution is a different function of the Finance Commission.
`)
section('ga',20,`
When the same product can be a final good or an input
Imagine buying milk to drink at home. The milk reaches the household as a final good. Now imagine a sweet shop buying that same milk to make rasgullas. The milk is an intermediate good in that production process. Counting its full price and then the full price of the sweets would count the milk twice. A firm’s value added pays for several things, including labour. Its value added can be much greater than its profit.
Which purchase is an intermediate good in the stated use?|Flour bought by a bakery to make bread for sale|A loaf bought for a family dinner|A book bought for personal reading|A chair bought for a home study|The bakery uses flour up in producing another product. The other buyers take the goods home for their own use.

How an index turns different prices into one number
A basket is a fixed selection of items and quantities for this comparison. Suppose it cost ₹400 in the base year, the reference year given an index of 100. If the same basket later costs ₹440, the index becomes 440 ÷ 400 × 100 = 110. The number 110 expresses the new price level relative to the base. For a change between two later years, use the earlier of those two index levels as the starting value.
A price index rises from 120 to 126 over a year. What is the inflation rate for that year?|5%|6%|26%|20%|The increase is six index points on a starting level of 120. Six divided by 120 gives 0.05, or 5%.

Why the person at the counter and the taxpayer can differ
A direct tax such as personal income tax is assessed on the income of the person earning it. With an indirect tax such as the Goods and Services Tax, or GST, a shop may collect tax from a buyer as part of the bill and account for it to the government. If an item’s price before tax is ₹100 and the example rate is 5%, the buyer pays ₹105. Only ₹5 is the tax component.
At a hypothetical tax rate of 10%, a bill including tax totals ₹220. How much is tax?|₹20|₹22|₹200|₹10|The bill represents 110 parts. The ten tax parts are 10/110 of ₹220, which is ₹20.

How to read the units in a physics question
A speed of 3 metres per second means travelling three metres each second at that pace. An acceleration of 3 metres per second squared means the velocity changes by 3 metres per second during each second. The small ² records this second division by time. A newton measures force. A joule measures energy transferred or work done. A watt means one joule transferred per second, so two machines doing equal work can have different power ratings.
A trolley starts from rest and accelerates in a straight line at 2 m/s² for 4 seconds. What is its final speed?|8 m/s|2 m/s|4 m/s|16 m/s|It gains 2 m/s each second. Four equal gains from zero give 8 m/s.

What actually travels when someone speaks?
Vibrating vocal cords create alternating regions of compressed and spread-out air. Nearby air particles move back and forth, passing the disturbance onwards. The sound can cross a room without the same air particles travelling all the way to the listener. Frequency counts complete vibrations each second. Its unit is the hertz, written Hz. Amplitude measures the size of the vibration. A guitar string can vibrate more strongly while keeping nearly the same frequency.
Two steady notes have frequencies of 250 Hz and 500 Hz. Which statement follows from those numbers?|The second has a higher pitch|The first must be louder|The second travels twice as fast in the same air|The first needs no medium|The second note makes twice as many cycles each second. Frequency determines pitch, while the given numbers tell us nothing about amplitude.

How to read V, I and R
A battery provides a voltage difference, a measure of energy available per unit of charge. The symbol V stands for voltage, measured in volts. Current I is the flow of charge per second, measured in amperes. A resistor limits that flow. Its resistance R is measured in ohms, written Ω. For a simple resistor, divide voltage by resistance to find current. Doubling the resistance while keeping the voltage fixed halves the current.
A 6 V battery supplies one 2 Ω resistor. It is replaced with a 6 Ω resistor. What happens to the current in this ideal circuit?|It falls from 3 A to 1 A|It rises from 1 A to 3 A|It stays at 3 A|It falls from 6 A to 2 A|Divide the same voltage by each resistance. The first current is 6/2 = 3 A. The next is 6/6 = 1 A.

What changes an atom’s identity or charge?
Protons carry positive charge, electrons negative charge and neutrons no electric charge. Equal numbers of protons and electrons balance to give a neutral atom. An atom that loses an electron is left with extra positive charge and becomes a positive ion. The proton count stays the same, so the element stays the same. Changing only the number of neutrons changes the mass of the nucleus. Forms of the same element with different neutron counts are called isotopes.
A particle has 11 protons, 12 neutrons and 10 electrons. What is its net charge in elementary charge units?|+1|−1|0|+12|The eleven positive charges and ten negative charges leave one positive charge. Neutrons contribute no charge.

How a cell, a tissue and an organ fit together
Imagine a school with students working in classes and several classes forming a department. In a plant, a cell is one living unit. A group of cells working together forms a tissue. A leaf is an organ containing several tissues. Inside many leaf cells, tiny structures called chloroplasts capture light energy for making sugars. A structure doing a particular job inside a cell is called an organelle. Xylem is a tissue that brings water to the leaf.
Which sequence goes from a structure inside a cell to a whole plant organ, in increasing order of organisation?|Chloroplast, leaf cell, leaf|Leaf, leaf cell, chloroplast|Leaf cell, chloroplast, leaf|Leaf, chloroplast, leaf cell|A chloroplast sits inside a leaf cell. Many cells and tissues form the complete leaf.

The heart has two pumps working together
The upper chambers, called atria, receive returning blood. The lower chambers, called ventricles, pump blood out. The right pump sends blood to the lungs, where oxygen enters across thin surfaces in tiny air sacs. The left pump sends blood through the aorta into the body. Narrow vessels called capillaries bring blood close to cells for exchange. The word pulmonary means connected with the lungs. That clue helps explain both pulmonary arteries and pulmonary veins.
Which chamber pumps oxygen-rich blood directly into the aorta?|Left ventricle|Right ventricle|Left atrium|Right atrium|The left ventricle supplies the body through the aorta. The right ventricle pumps towards the lungs.

Read an arrow as a transfer of energy
When drawing a food chain, point the arrow from the food towards the eater. A rice plant captures light energy. A mouse gets some of that stored energy by eating the grain. An owl gets part of the mouse’s energy. Each organism uses energy for its own life processes, and some energy leaves as heat. That is why the highest level in a chain typically receives much less energy than the producers captured.
In a food chain drawn as rice plant → mouse → owl, what does the second arrow mean?|Energy in the mouse passes to the owl|The owl supplies sunlight to rice|The mouse eats the owl|The owl returns all energy to the plant|The arrow follows energy as a predator eats its prey. Here the owl consumes the mouse.

Why cleaner water can depend on fields upstream
Rain can carry excess fertiliser into a pond. The nutrients encourage algae to grow rapidly, forming a bloom. Thick growth can block sunlight. As dead material accumulates, microbes use dissolved oxygen while breaking it down. Fish may struggle even though the pond is full of water. The term eutrophication describes excessive nutrient enrichment and the resulting growth. Reducing nutrient runoff addresses an early link in the chain before the oxygen level falls.
Which change would most directly reduce the nutrient supply behind a fertiliser-driven algal bloom?|Reducing fertiliser runoff into the pond|Adding dead leaves to the pond|Blocking sunlight on a distant road|Increasing the pond’s fertiliser input|Fewer nutrients entering the pond can reduce the excessive growth that begins this chain of events.

How a space mission divides the work
A launch vehicle is the rocket that carries a spacecraft away from Earth. A spacecraft may itself carry several parts. In Chandrayaan-3, a propulsion module carried the lander module towards the Moon. Vikram made the controlled landing. Pragyan then travelled across the surface. A scientific instrument carried to perform a task is part of a payload. Think of the distinction between a delivery vehicle, the equipment it brings and the measurements the equipment makes.
Which part of Chandrayaan-3 made the controlled descent to the lunar surface carrying the rover?|Vikram|Pragyan|Mangalyaan|Aditya-L1|Vikram was the lander. Pragyan was the rover it carried for travel across the surface.
`)
section('ga',32,`
Which year does the Budget cover?
India’s financial year starts on 1 April and ends on 31 March. The Budget for 2026–27 therefore covers nine months of 2026 and three of 2027. An estimate is a forecast made before the final accounts are available. For example, a fiscal deficit estimated at 4.3% of gross domestic product (GDP) means the government expects a funding gap of ₹4.30 for every ₹100 of output in the economy. This percentage uses GDP as its base.
Which date falls within India’s 2026–27 financial year?|15 February 2027|15 February 2026|31 March 2026|1 April 2027|The year runs from 1 April 2026 through 31 March 2027. February 2027 comes just before it ends.

What does 255/5 tell you?
A cricket score has two parts. The number before the slash counts runs. The number after it counts wickets lost. In the 2026 men’s T20 final, India’s 255/5 meant 255 runs with five wickets down. New Zealand needed 255 to draw level and 256 to win in its innings. To find the winning margin when the first team wins, compare the two actual scores. The extra run needed to win belongs only to the target.
India made 255/5 and New Zealand scored 159. What was India’s winning margin?|96 runs|97 runs|91 runs|5 runs|Subtract the runs scored by the two teams. 255 − 159 = 96. Using the target of 256 gives a difference one run too large.

Where did the decision happen?
A heritage site is a place that people want to protect for future generations. Inscription means formally adding the place to the World Heritage List. Each decision can involve two locations. In 2026 the World Heritage Committee met in Busan in the Republic of Korea. The place it recognised was Sarnath, in Uttar Pradesh, India. India’s total rose to 45 because the site is in India, even though the committee met abroad.
A report says the committee inscribed Sarnath at its session in Busan. Which city hosted the session?|Busan|Sarnath|Antalya|New Delhi|The session is the meeting where the decision was made. Busan hosted it. Sarnath was the place added to the list.

Why do electricity bills count hours?
A watt (W) measures how quickly a device uses energy. A watt-hour (Wh) measures the energy used by one watt over an hour. Multiply watts by hours to compare two lamps. A 10 W lamp used for three hours needs 30 Wh. Turning the lamp off when you leave saves energy by cutting the hours. Replacing it with a lamp that gives the same light at fewer watts improves efficiency.
A 20 W lamp is replaced by an equally bright 8 W lamp. How much energy does this save in five hours?|60 Wh|12 Wh|40 Wh|100 Wh|Each hour saves 20 − 8 = 12 Wh. Over five hours, that is 12 × 5 = 60 Wh. The new lamp itself uses 40 Wh.

How do the two groups overlap?
SAARC stands for South Asian Association for Regional Cooperation. BIMSTEC stands for Bay of Bengal Initiative for Multi-Sectoral Technical and Economic Cooperation. Imagine a circle for each group with a shared middle. Put Bangladesh, Bhutan, India, Nepal and Sri Lanka in the middle. Put Afghanistan, Maldives and Pakistan on the SAARC side and Myanmar and Thailand on the BIMSTEC side. Count the middle once to find how many different countries the two circles contain.
If each member country sends one delegate even if it belongs to both groups, how many delegates attend?|10|15|13|7|There are five shared countries, three in SAARC alone and two in BIMSTEC alone. So 5 + 3 + 2 = 10. Adding 8 and 7 directly counts five countries twice.
`)
section('pc',1,`
What happens inside the processor?
Imagine a program checking whether a score of 62 reaches a pass mark of 50. The score and the pass mark are data. The instruction tells the computer to compare them. Fetch means getting the instruction from memory. Decode means working out which operation it requests. During execution, tiny storage locations called registers can supply the two values to the arithmetic logic unit. The comparison gives a yes or no result. The program can use that result to choose the next message.
In a program comparing a score of 42 with a pass mark of 50, which item is an instruction?|Compare the two numbers|The number 42|The number 50|The screen showing “Review”|An instruction tells the processor what to do. The numbers are the data it acts on, and the screen is an output device.

Which end of the cable matters?
Suppose you need to project a lesson from a laptop onto a wall. The laptop sends the picture out and the projector receives it. Look for a video output on the laptop and a matching input on the projector. A port is the socket in a device. The connector is the plug on the cable. If the devices have different ports, check that any adapter supports the signal and the direction you need. Two matching plugs alone cannot turn two outputs into a working pair.
To send a picture from a laptop to a projector, which pair must the cable link?|Laptop output to projector input|Laptop input to projector input|Laptop output to projector output|Laptop input to projector output|Start with the source of the picture. The picture leaves the laptop through an output and enters the projector through an input.

How can two symbols store many values?
A single bit gives two choices, 0 or 1. A pair of bits gives four possible patterns, 00, 01, 10 and 11. You could use those patterns to record which of four options a learner picked. Adding another bit doubles the possibilities because each old pattern can now end in either 0 or 1. Eight bits make one byte, giving 256 patterns. The program decides what a particular pattern represents, such as a number or a colour.
A quiz must record one of five possible outcomes, including “skipped”. What is the smallest number of bits that can do this?|3 bits|2 bits|4 bits|5 bits|Two bits cover only four outcomes. A third bit doubles the capacity to eight patterns, enough for all five.

Is it a copy or just directions?
Think of a shortcut as a slip of paper telling you where to find a book. The slip can fit into your pocket even when the book cannot. Similarly, a shortcut on a pen drive may point back to a large video on your laptop. Another computer cannot open that video through the shortcut if it cannot reach the original. To make a portable copy, copy the video itself and check that it plays with the original location unavailable.
A 2 GB video stays on a laptop. Only a 2 KB shortcut is copied to a pen drive. What does the drive contain?|Directions to the video|A compressed copy of the entire video|The first two minutes of the video|An independent backup of the video|The shortcut records how to locate its target. Its very small size is a clue that the video data did not travel with it.

Why does a file have an extension?
In the filename Practice.march.xlsx, the part after the last dot is the extension. It gives Windows a clue that this is an Excel workbook. The actual file format is how the information is arranged inside the file. Imagine sticking a label saying “photograph” on a notebook. The pages inside stay the same. In the same way, renaming a workbook with a .pdf ending leaves its contents unchanged. Exporting to PDF creates data that a PDF reader can understand.
A classmate needs a PDF of your workbook. Which action creates a genuine PDF?|Use Excel’s PDF export option|Replace .xlsx with .pdf in the filename|Name its folder PDF|Make a shortcut called PDF|Exporting writes the document in the required format. Renaming a file, a folder or a shortcut changes labels only.

Where will a shortcut take effect?
Focus means the place currently receiving keyboard commands. Imagine a worksheet open behind a small search box. If the blinking cursor is inside the box, Ctrl + A can select the words in that box. Type new text and it replaces the highlighted words. In a folder’s file list, the same shortcut selects the items in that list. Before pasting, look for the cursor or highlight to see which part of the window is ready to change.
A search field contains the word “history”. All its letters are highlighted. You type “rivers”. What will the field contain?|rivers|historyrivers|rivershistory|history|Typing replaces the selected text. With the cursor after the last letter and no selection, the new letters would instead be added at the end.

How does Word personalise each letter?
Imagine a table with two column headings, Name and Centre. The first row of data contains Asha and Jaipur. The next contains Rafi and Kochi. Each data row is one record. In the main letter, insert the merge fields for Name and Centre wherever those details should appear. A field is a space Word fills from the matching column. During the merge, Word uses one selected record at a time, keeping each person’s name and centre together.
A standard letter uses three merge fields and the recipient list contains eight selected records. How many letters will a normal letter merge create?|8|3|11|24|Each selected record produces one letter. The three fields fill three places inside each of the eight letters.
`)
section('pc',8,`
How do you read a rectangular range?
Picture the worksheet as a table. Columns run down the page and rows run across it. In B2:D3, the colon means “through”. Start at the upper left corner B2 and end at the lower right corner D3. The rectangle covers columns B, C and D in rows 2 and 3. That makes six cells. A formula such as =SUM(B2:D3) includes the numbers anywhere inside the rectangle, even in cells whose names you never typed.
In the range B2:D3, B2 contains 5, C3 contains 7 and D3 contains 2. All other cells are empty. What does =SUM(B2:D3) return?|14|7|12|9|C3 lies inside the rectangle, so its 7 counts along with both corner values. The total is 5 + 7 + 2 = 14.

How does Excel choose a message?
Read =IF(C2<10,"Practise","Ready") aloud as “If the value in C2 is less than ten, show Practise. Otherwise show Ready.” The first part asks a question. The next two parts give the messages for yes and no, in that order. The quotation marks tell Excel that these are words to display. To include ten in the first group, use <=, which means less than or equal to. Test values just below, exactly at and just above the boundary.
Which condition gives the first message only to scores of 40 or lower in cell D5?|D5<=40|D5<40|D5>=40|D5=40|The less-than sign includes all scores below 40 and the equals sign also includes 40. An equals sign on its own would miss 39.

What changes when you choose a layout?
Imagine making one slide with a title and two photos. A layout gives you places to put them. These ready-made boxes are called placeholders. Selecting a picture placeholder lets you insert a picture into that slot. A theme supplies shared colours and fonts across the presentation. You can therefore keep one theme while using a title slide, a two-picture comparison and a final slide with a list. Choose the layout for each slide according to what the audience needs to see together.
You want a title and two side-by-side content boxes on one slide while keeping the same colours. What should you choose?|A two-content layout|A different colour theme|A slide transition|Speaker notes|The layout arranges the placeholders on a slide. The theme can stay the same while the boxes change position.

How do you read a web address?
Consider the sample address https://example.org/notes/history.pdf. The opening https tells the browser how to request the resource over a protected connection. The name between the double slash and the next slash is the host, example.org. The rest, /notes/history.pdf, is the path that tells the site which resource to return. A site can provide many paths under one host. Changing the path can take you to a different document while keeping you on that host.
In https://example.org/papers/english.pdf, which part is the host name?|example.org|https|papers|english.pdf|Look after the double slash and stop at the next slash. The two parts after the host belong to the resource path.

What keeps two inboxes in step?
A protocol is a shared set of rules for exchanging information. Think of a mail server as a central post office for your account. With IMAP, your phone and laptop can work with the same folders on that server. Mark a message as read on your phone, and your laptop can show the change after it reconnects and synchronises. SMTP handles sending messages. POP3 mainly retrieves messages and offers much less support for keeping folder changes in step across devices.
A learner organises incoming mail into folders and wants those folder changes reflected on a second device. Which email protocol is designed for that job?|IMAP|SMTP|POP3|DNS|IMAP works with mail folders on the server. Both devices can see the updated folders when they synchronise.

How does a long message arrive in order?
Think of a long set of notes mailed in numbered envelopes. The envelopes might take different routes and arrive out of order. IP, the Internet Protocol, helps data travel towards the correct address. When a connection uses TCP, the Transmission Control Protocol, numbers identify the positions of pieces in the original stream. The receiving side can put them in order, and the sender can send missing data again. An application can then read the stream in its original order.
Which protocol provides an ordered stream of data and can retransmit missing parts of that stream?|TCP|IP alone|DNS|Wi-Fi|TCP keeps track of the positions of the data and handles retransmission. IP addresses and carries packets, while DNS looks up names.

How can a message imitate a real service?
Phishing is an attempt to trick someone into revealing information or taking an unsafe action. Imagine receiving an email saying your exam application will be cancelled in ten minutes unless you sign in through a button. A logo can be copied and a familiar sender name can be misleading. The short deadline pressures you to act before checking. Open the official portal independently using its known address, check for notices there and report the suspicious message.
An email with a familiar logo demands an immediate password check. Which action lets you verify the claim independently?|Open the known official portal yourself|Use the link below the logo|Call the number supplied in that email|Reply with your password|Using a trusted address takes you outside the sender’s instructions. The sender can control links and numbers included in the message.

Who is paying whom?
The payer is the person sending money. The payee, also called the beneficiary, is the person or business meant to receive it. When you scan a shop’s UPI QR code, your app can fill in the payment details for you. Read the recipient name and amount before authorising the payment. If the name is unfamiliar or the amount is wrong, stop and verify the details with the shop. Scanning a code alone cannot tell you whether the intended person will be paid.
You owe a shop ₹180. The name looks right but the UPI approval screen shows ₹1,800. What should you do?|Cancel and verify the correct amount before paying|Approve because the name matches|Pay first and request a refund|Share your PIN so the shop can edit it|An extra zero makes the amount ten times too large. Check both the recipient and the amount before authorising any payment, and keep your PIN private.
`)
})()
