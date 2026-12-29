// Learner-facing text and original MCQs. Each block is one lesson.
(() => {
  function chapter(id, group, content) {
    content.trim().split(/\n\s*\n/).forEach(block => {
      const [title, concept, example, tip, tiles, ...rows] = block.trim().split('\n').map(s => s.trim())
      const fields = line => line.split('|').map(s => s.trim())
      add(id, group, title, concept, fields(example), tip, rows.map(fields), fields(tiles))
    })
  }
  chapter('ga', 'Indian history', `
The first cities of the Indus valley
Archaeologists use the objects and buildings people left behind to study the past. The mature Harappan phase lasted roughly from 2600 to 1900 BCE. Planned streets, drains, seals and standard weights connected many settlements.
Imagine finding drains linked to several houses. They suggest shared planning.|Matching weights across distant towns suggest traders used common measures.|A seal with symbols shows people used a script. We still cannot reliably read it.
Pair one distinctive find with each site. Mohenjo-daro and Harappa are in present-day Pakistan.
Mohenjo-daro|Great Bath|Dholavira|Reservoirs|Kalibangan|Ploughed field
Which Harappan city is known for the Great Bath?|Mohenjo-daro|Dholavira|Harappa|Kalibangan|The brick-lined water tank was uncovered at Mohenjo-daro.
A visitor to Dholavira in Gujarat is most likely studying which ancient system?|Water storage|Rail transport|Paper currency|Gunpowder production|Dholavira conserved scarce water in large reservoirs.
Why is a detailed translation of a Harappan seal uncertain?|The script remains undeciphered|All seals are blank|The script uses modern Hindi|Only coins carry writing|Scholars have found symbols but have no generally accepted way to read them.

The Vedas, kingdoms and new teachings
The Rigveda contains early hymns. By the sixth century BCE, large states called mahajanapadas had emerged. Fertile land and river routes helped Magadha grow. Teachers including the Buddha and Mahavira offered paths for overcoming suffering and attachment.
Place Magadha in the middle Ganga valley, largely in present-day Bihar.|Follow the Buddha from enlightenment at Bodh Gaya to his first sermon at Sarnath.|Connect Mahavira, the 24th Jain Tirthankara, with ahimsa or non-violence.
Separate the founder or teacher, the place and the event. The same place can appear in several different questions.
Early hymns|Rigveda|Powerful state|Magadha|Buddhism|Eightfold Path|Jainism|Mahavira
Which Veda is the earliest collection of Vedic hymns?|Rigveda|Samaveda|Yajurveda|Atharvaveda|The Rigveda is the earliest of the four Vedas.
Where did the Buddha attain enlightenment according to Buddhist tradition?|Bodh Gaya|Lumbini|Sarnath|Kushinagar|Lumbini marks his birth and Sarnath his first sermon. Bodh Gaya marks enlightenment.
Who is the 24th Tirthankara in Jain tradition?|Mahavira|Parshvanatha|Gautama Buddha|Ashoka|Mahavira was the 24th. Parshvanatha was the 23rd.

Mauryas, Guptas and southern kingdoms
A dynasty is a line of rulers from one family. Chandragupta Maurya founded the Mauryan empire. His grandson Ashoka used inscriptions to spread dhamma, principles for ethical conduct. Centuries later Gupta rulers supported Sanskrit culture and learning.
Read a clue about remorse after Kalinga. It points to Ashoka and his rock edicts.|A clue about Samudragupta and the Prayaga inscription points to the Guptas.|For early southern India, associate Sangam poems in Tamil with the Cheras, Cholas and Pandyas.
Chandragupta Maurya and Chandragupta I of the Gupta dynasty lived centuries apart. Use the family name to distinguish them.
Mauryas|Pataliputra|Ashoka|Kalinga|Guptas|Samudragupta|Sangam|Tamil
Which emperor expressed remorse over the conquest of Kalinga?|Ashoka|Harsha|Kanishka|Chandragupta II|Ashoka discussed the suffering caused by Kalinga in Major Rock Edict XIII.
The Prayaga Prashasti composed by Harisena praises whom?|Samudragupta|Bindusara|Bimbisara|Alauddin Khalji|Harisena recorded the achievements of the Gupta ruler Samudragupta.
The Sangam collections are primarily in which language?|Tamil|Pali|Persian|Sanskrit|The collections are foundational works of early Tamil literature.

Sultanates, Vijayanagara and the Mughals
The Delhi Sultanate began in 1206 and passed through the Mamluk, Khalji, Tughlaq, Sayyid and Lodi dynasties. Vijayanagara grew in the south from the 14th century. Babur defeated Ibrahim Lodi in 1526, laying the foundation of Mughal rule.
Use the first battle of Panipat as a dividing line. The last Lodi ruler fell there.|Place Akbar later. His mansabdari system gave officers ranks linked to status and military duties.|Trace the southern power centre to Hampi on the Tungabhadra river.
Memorise Panipat by opponents. The 1556 battle involved Hemu and Akbar’s forces, while the 1761 battle involved the Marathas and Ahmad Shah Abdali.
1206|Delhi Sultanate|1336|Vijayanagara|1526|Babur|1556|Akbar’s forces
Which dynasty ruled Delhi just before Babur’s victory at Panipat?|Lodi|Khalji|Tughlaq|Sayyid|Babur defeated Ibrahim Lodi in 1526.
Hampi was the capital of which empire?|Vijayanagara|Maurya|Gupta|Kushan|The ruins at Hampi mark the capital on the Tungabhadra.
Under Akbar, what did a mansab indicate?|Official rank|Land crop|Temple style|Trade route|Mansab meant rank and helped organise imperial service.

Company rule, reform and 1857
The East India Company gained political power after Plassey in 1757 and Buxar in 1764. Diwani rights in 1765 allowed it to collect revenue in Bengal, Bihar and Orissa. Revenue settlements changed who paid whom.
Under the Permanent Settlement of 1793, zamindars owed a fixed land revenue to the Company.|In a ryotwari area the government dealt directly with individual cultivators. Mahalwari settlements usually worked through a village or estate.|After the 1857 revolt, the 1858 Act transferred the government of India from the Company to the Crown.
The uprising began at Meerut and spread to Delhi and other centres. Connect Rani Lakshmibai with Jhansi and Begum Hazrat Mahal with Lucknow.
1757|Plassey|1764|Buxar|1765|Diwani|1858|Crown rule
Which battle came immediately before the 1765 grant of Diwani among these options?|Buxar|Plassey|Talikota|Haldighati|Buxar in 1764 strengthened the Company’s position before the grant.
Which settlement dealt directly with cultivators?|Ryotwari|Permanent Settlement|Mahalwari|Mansabdari|The ryot was the cultivator who dealt directly with the revenue authority.
Who led resistance in Jhansi in 1857–58?|Rani Lakshmibai|Sarojini Naidu|Aruna Asaf Ali|Begum Hazrat Mahal|Lakshmibai defended Jhansi. Begum Hazrat Mahal was active in Awadh.
Which law transferred rule from the East India Company to the British Crown?|Government of India Act 1858|Regulating Act 1773|Charter Act 1813|Indian Councils Act 1909|The 1858 Act ended Company government after the uprising.

From social reform to independence
Raja Rammohan Roy founded the Brahmo Sabha in 1828. Ishwar Chandra Vidyasagar campaigned for widow remarriage. The Indian National Congress first met in Bombay in 1885. The 1905 partition of Bengal spurred Swadeshi, a campaign for local goods.
A student refusing to attend a colonial school in 1920 fits Non-Cooperation.|Making salt at Dandi in 1930 openly broke a law. This was Civil Disobedience.|The 1942 call for the British to leave was Quit India. Independence followed on 15 August 1947.
For movement questions, identify the action before choosing the year. Swadeshi encouraged domestic production and boycotts.
1905|Swadeshi|1920|Non-Cooperation|1930|Salt March|1942|Quit India
Where did the Indian National Congress hold its first session?|Bombay|Madras|Lahore|Calcutta|W. C. Bonnerjee presided over the first session in Bombay in 1885.
Which march launched Gandhi’s Civil Disobedience campaign in 1930?|Dandi March|Champaran visit|Bardoli Satyagraha|Kheda Satyagraha|Gandhi marched from Sabarmati to Dandi to challenge the salt law.
Which movement is associated with the call “Do or Die”?|Quit India|Swadeshi|Khilafat|Home Rule|Gandhi made the appeal at the launch of Quit India in August 1942.
Who campaigned for the Hindu Widows’ Remarriage Act of 1856?|Ishwar Chandra Vidyasagar|Bal Gangadhar Tilak|Bhagat Singh|Subhas Chandra Bose|Vidyasagar led a campaign drawing on petitions and scriptural arguments.
`)
  chapter('ga', 'Art, culture and sport', `
Dance, music and regional traditions
Learn each dance alongside its region. Bharatanatyam is associated with Tamil Nadu, Kuchipudi with Andhra Pradesh and Odissi with Odisha. Kerala has both Kathakali and Mohiniyattam. Classical forms also include Kathak in northern India, Manipuri in Manipur and Sattriya in Assam.
A question gives Assam and a classical tradition linked to monasteries called sattras. Choose Sattriya.|If the question asks about a folk dance of Assam, look for Bihu instead.|For music, group Hindustani with northern India and Carnatic with the south. Both use ragas for melody and talas for rhythm.
Kathak and Kathakali sound similar. Elaborate painted faces and dance drama point to Kathakali.
Assam|Sattriya|Kerala|Kathakali|Odisha|Odissi|Manipur|Manipuri
Which classical dance took shape in the sattras of Assam?|Sattriya|Odissi|Kathak|Kuchipudi|The name links to the Vaishnavite monasteries called sattras.
Which pair belongs to the same state?|Kathakali and Mohiniyattam|Kathak and Sattriya|Odissi and Manipuri|Kuchipudi and Odissi|Both Kathakali and Mohiniyattam come from Kerala.
In Indian classical music, what organises beats into a cycle?|Tala|Raga|Shruti|Sahitya|Tala provides the rhythmic cycle. Raga supplies the melodic framework.

Buildings, paintings and books
A stupa is a Buddhist monument, often a dome holding relics. A chaitya is a prayer hall and a vihara is a monastery. Temple questions often contrast the curving tower of Nagara temples with the stepped tower over the sanctum in Dravida temples.
For a Buddhist stupa with carved gateways, remember Sanchi in Madhya Pradesh.|For rock-cut caves with Buddhist murals, remember Ajanta in Maharashtra. Ellora includes Buddhist, Hindu and Jain caves.|For a book, pair its language with its author. Gitanjali is linked to Rabindranath Tagore and the play Shakuntala to Kalidasa.
The entrance tower of a southern temple is its gopuram. The tower over the main shrine is the vimana.
Sanchi|Stupa|Ajanta|Murals|Konark|Sun Temple|Thanjavur|Brihadisvara
What is a traditional Buddhist monastery called?|Vihara|Stupa|Gopuram|Torana|A vihara houses monks. A stupa is a commemorative or relic monument.
Which state contains the Sun Temple at Konark?|Odisha|Gujarat|Bihar|Tamil Nadu|The chariot-shaped temple at Konark is on the coast of Odisha.
Who wrote Gitanjali?|Rabindranath Tagore|Premchand|R. K. Narayan|Bankim Chandra Chattopadhyay|Gitanjali is a collection of Tagore’s poetry.

Trophies, terms and tournaments
Match the competition to both its sport and its format. The Ranji Trophy is Indian domestic first-class cricket. The Santosh Trophy is football. The Thomas Cup and Uber Cup are world team competitions in badminton.
Spot the word “team”. The Thomas Cup is for men and the Uber Cup for women.|For tennis, pair the Davis Cup with men’s teams and the Billie Jean King Cup with women’s teams.|For playing terms, a shuttlecock points to badminton, a wicket to cricket and a penalty corner to hockey.
An individual championship and a team trophy can belong to the same sport. Check which one the question asks about.
Ranji|Cricket|Santosh|Football|Uber|Badminton|Davis|Tennis
Which sport awards the Santosh Trophy?|Football|Cricket|Badminton|Tennis|Indian teams compete for the Santosh Trophy in football.
Which competition is for women’s national badminton teams?|Uber Cup|Thomas Cup|Davis Cup|Ranji Trophy|The Uber Cup is the women’s team championship in badminton.
A penalty corner is part of which sport?|Field hockey|Squash|Cricket|Boxing|Hockey awards a penalty corner for specified defensive offences.
`)
  chapter('ga', 'Geography and neighbours', `
Latitude, longitude and Indian time
Latitude measures distance in degrees north or south of the equator. Longitude measures east or west from Greenwich. Earth rotates through about 360° in 24 hours, so 15° corresponds to one hour of local solar time.
Divide 60 minutes by 15 degrees. Each degree changes local solar time by four minutes.|India uses 82°30′ E as its standard meridian, or 82.5 degrees east.|Multiply 82.5 by 4 to get 330 minutes. Indian Standard Time is 5 hours 30 minutes ahead of UTC.
Add time when moving east. Clocks across India follow one standard time even though sunrise differs by longitude.
Earth turns|360° a day|One hour|15°|One degree|4 minutes|IST|UTC + 5 h 30
Which line divides Earth into northern and southern hemispheres?|Equator|Prime meridian|Tropic of Cancer|Arctic Circle|The equator is the zero line of latitude.
Two places are 7° apart in longitude. How far apart are their local solar times?|28 minutes|7 minutes|14 minutes|42 minutes|Each degree contributes four minutes, so 7 × 4 = 28.
When UTC is 6 am, what is the time in India?|11.30 am|12.30 pm|12.30 am|10.30 am|Add five hours and thirty minutes to 6 am.

Landforms, rocks and plate movement
The Indian plate moving into Eurasia raised the Himalayas, young fold mountains. Erosion carries rock fragments downhill. Rivers spread these sediments over the northern plains. The older Peninsular Plateau contains much harder rock.
Trace a rock from a mountain to a plain. Weathering breaks it and erosion carries the pieces away.|When a river slows, sand and silt settle as alluvium. Over time such layers can become sedimentary rock.|Cooling lava forms igneous rock such as basalt. Heat and pressure can change limestone into marble, a metamorphic rock.
The Western Ghats form a more continuous barrier than the Eastern Ghats, which several large rivers cut through.
Collision|Himalayas|Deposition|Northern plains|Lava flows|Deccan Traps|Pressure and heat|Marble
Which process formed most of the northern plains of India?|River deposition|Meteor impact|Coral growth|Volcanic eruption|The Indus, Ganga and Brahmaputra systems deposited layers of sediment.
Basalt formed from cooling lava belongs to which rock group?|Igneous|Metamorphic|Sedimentary|Fossil fuel|Igneous rocks form when molten material solidifies.
Which range runs close to India’s western coast?|Western Ghats|Aravalli|Himalayas|Vindhya|The Western Ghats parallel much of the Arabian Sea coast.

Rivers, tributaries and deltas
A tributary joins a larger river. A distributary branches away near the mouth. The Ganga takes its name where the Bhagirathi meets the Alaknanda at Devprayag. The Yamuna joins it at Prayagraj.
Trace a route east from the plateau. The Mahanadi, Godavari, Krishna and Kaveri drain into the Bay of Bengal.|Follow the Narmada and Tapi west through rift valleys to the Arabian Sea. They form estuaries.|Sediment builds a delta where a river splits into channels near the coast. The Sundarbans occupy part of the Ganga–Brahmaputra–Meghna delta.
A delta is land built from deposits. An estuary is a tidal mouth where fresh and sea water mix.
Devprayag|Ganga begins|Prayagraj|Yamuna joins|Sundarbans|Delta|Narmada|Estuary
Which river drains into the Arabian Sea?|Tapi|Godavari|Krishna|Mahanadi|The Tapi runs west across peninsular India.
Where do the Alaknanda and Bhagirathi meet?|Devprayag|Prayagraj|Haridwar|Varanasi|Their confluence at Devprayag gives the river the name Ganga.
What do we call a channel that branches away from the main river in a delta?|Distributary|Tributary|Watershed|Glacier|A distributary takes water away from the main channel. A tributary feeds it.

Monsoons and rain shadows
A monsoon is a seasonal shift in winds. In summer the land warms rapidly and moist winds reach India from the southwest. As air rises along mountains, it cools and water vapour condenses into droplets.
Imagine an Arabian Sea wind meeting the Western Ghats. It climbs the western slope and produces heavy rain.|Air descends on the eastern side, warms and becomes relatively dry. This creates a rain shadow.|In autumn, northeast winds gain moisture over the Bay of Bengal and bring rain to the Tamil Nadu coast.
Windward means facing the incoming wind. Leeward means the sheltered side.
Sea|Moist air|Windward slope|Rising and cooling|Leeward slope|Drier air
Which side of a mountain usually gets heavier rain from incoming moist air?|Windward|Leeward|Both always equal|The side farthest from the wind|Rising air cools and condenses on the windward slope.
Which coast receives substantial rain from the northeast monsoon?|Coromandel|Konkan|Malabar|Kutch|Northeast winds pick up moisture over the Bay of Bengal and reach the Tamil Nadu coast.
Which phrase best describes a monsoon?|Seasonal wind reversal|Daily tide|Permanent ocean current|Single thunderstorm|A monsoon is a seasonal circulation pattern, often bringing a rainy season.

Soils, crops and resources
Alluvial soils develop from river deposits. Clay-rich black soil holds water and suits cotton. Red soil gets its colour from iron compounds. Heavy rain can wash nutrients out of laterite soils, a process called leaching.
Build a crop calendar. With monsoon rains, sow kharif crops such as rice and maize.|In the cooler months, sow rabi crops such as wheat, gram and mustard. Short summer crops include watermelon.|Now add a resource map. Jharia is known for coal and the Mumbai High offshore field for petroleum.
A crop can grow in more than one season. For a standard question use its main Indian season unless a region is given.
Black soil|Cotton|Kharif|Paddy|Rabi|Wheat|Zaid|Watermelon
Which name is also used for black cotton soil?|Regur|Khadar|Bhangar|Laterite|Regur is the moisture-retaining black soil of the Deccan region.
Which pair belongs to the main rabi season?|Wheat and mustard|Rice and cotton|Maize and jute|Bajra and soybean|Wheat and mustard typically grow through the cool season.
Jharia in Jharkhand is best known for which mineral resource?|Coal|Petroleum|Mica only|Gold|Jharia is a major coalfield, particularly for coking coal.

India’s neighbours on a map
Draw India in the centre. Put Pakistan to the west, China, Nepal and Bhutan along the northern side, and Bangladesh and Myanmar to the east. Place Sri Lanka across the Palk Strait and Maldives southwest in the Indian Ocean.
Pair Nepal with Kathmandu and Bhutan with Thimphu. Both are landlocked Himalayan neighbours.|Pair Bangladesh with Dhaka and Myanmar with Naypyidaw. West Bengal borders Bangladesh while Manipur borders Myanmar.|Add Islamabad for Pakistan, Beijing for China, Kabul for Afghanistan and Malé for Maldives. Sri Jayawardenepura Kotte houses Sri Lanka’s parliament.
Connect each capital to a physical feature. The Ganga’s main channel is known as the Padma in Bangladesh.
West|Pakistan|Himalayas|Nepal and Bhutan|East|Bangladesh and Myanmar|South|Sri Lanka
Which strait separates Tamil Nadu from northern Sri Lanka?|Palk Strait|Strait of Hormuz|Strait of Malacca|Bering Strait|The Palk Strait lies between India and Sri Lanka.
Which capital belongs to Bhutan?|Thimphu|Kathmandu|Dhaka|Malé|Thimphu is Bhutan’s capital. Kathmandu is Nepal’s.
Which of these Indian states shares a boundary with Myanmar?|Manipur|Bihar|Punjab|Sikkim|Manipur is one of the northeastern states bordering Myanmar.
Which river name is used in Bangladesh for the main stream of the Ganga?|Padma|Irrawaddy|Mekong|Salween|The Ganga continues across the border as the Padma.
`)
  chapter('ga', 'Constitution and government', `
The Preamble and constitutional timeline
A constitution sets limits on public power and explains how institutions work. India’s Constituent Assembly adopted the Constitution on 26 November 1949. Most provisions came into force on 26 January 1950, when India became a republic.
In the Preamble, sovereign means independent in making decisions. Democratic means voters choose representatives.|A republic has a head of state who does not inherit the office. Secular governance treats religions without establishing a state religion.|Remember the four goals of justice, liberty, equality and fraternity. Fraternity refers to a sense of common belonging.
The 42nd Amendment in 1976 added the words socialist, secular and integrity to the Preamble.
1947|Independence|1949|Adoption|1950|Republic|1976|42nd Amendment
On which day did the Constituent Assembly adopt India’s Constitution?|26 November 1949|26 January 1950|15 August 1947|26 January 1930|26 November is Constitution Day. Most provisions took effect the following January.
Who chaired the Drafting Committee of the Constituent Assembly?|B. R. Ambedkar|Rajendra Prasad|Jawaharlal Nehru|Sardar Patel|Ambedkar chaired the Drafting Committee. Rajendra Prasad presided over the Assembly.
Which term in the Preamble points to a non-hereditary head of state?|Republic|Sovereign|Secular|Fraternity|A republic has no hereditary monarch as its head.

Rights, duties and Directive Principles
Fundamental Rights in Part III give people protections that courts can enforce. Part IV lists Directive Principles, goals for government policy. Part IVA describes citizens’ Fundamental Duties.
Match equality before the law to Article 14, and life and personal liberty to Article 21.|To ask the Supreme Court to enforce a Fundamental Right, recall Article 32. High Courts issue writs under Article 226.|For a citizen’s duty to protect the environment, use Article 51A. For the State’s environmental responsibility, use Article 48A.
Fundamental Duties appear in Part IVA. Read the final letter carefully, because Part IV covers policy goals.
Part III|Rights|Part IV|Policy goals|Part IVA|Duties
Which article guarantees equality before the law?|Article 14|Article 21|Article 32|Article 51A|Article 14 protects equality before the law and equal protection of the laws.
A citizen seeks enforcement of a Fundamental Right in the Supreme Court. Which article applies?|Article 32|Article 44|Article 280|Article 324|Article 32 protects the right to constitutional remedies.
Which part contains the Directive Principles of State Policy?|Part IV|Part III|Part IVA|Part II|Part IV guides public policy. These principles cannot themselves be enforced by a court.

Parliament and the Union executive
India’s Parliament consists of the President and two Houses. Voters directly elect the Lok Sabha. The Rajya Sabha represents states and union territories and includes nominated members. It is a continuing House, with about a third retiring every two years.
For an ordinary bill, follow debate and approval in both Houses, then presidential assent.|For a Money Bill, begin in the Lok Sabha. The Rajya Sabha can recommend changes within 14 days.|The President appoints the Prime Minister. The Council of Ministers is collectively responsible to the Lok Sabha.
Distinguish the Speaker, who presides over the Lok Sabha, from the Vice-President, who chairs the Rajya Sabha.
Lok Sabha|Speaker|Rajya Sabha|Vice-President|Union ministers|Responsible to Lok Sabha
Which House is never dissolved as a whole?|Rajya Sabha|Lok Sabha|State Legislative Assembly|House of the People|The upper House continues as members retire in batches.
Where can a Money Bill be introduced in Parliament?|Lok Sabha only|Rajya Sabha only|Either House|Supreme Court|A Money Bill originates in the Lok Sabha. The other House may make recommendations.
Who is the ex officio Chairman of the Rajya Sabha?|Vice-President|President|Prime Minister|Lok Sabha Speaker|The Vice-President holds this chair by virtue of office.

Federalism, courts and public institutions
The Seventh Schedule separates legislative subjects into Union, State and Concurrent Lists. Defence is a Union subject, police generally a State subject and education a Concurrent subject. Judicial review allows courts to test government action against the Constitution.
For village government, use the 73rd Amendment and Panchayats. For urban government, use the 74th and municipalities.|For elections to Parliament or state legislatures, recall Article 324 and the Election Commission of India. Local elections fall under State Election Commissions.|The Comptroller and Auditor General audits public accounts. The Finance Commission recommends how tax proceeds should be shared.
The Constitution establishes the CAG under Article 148 and provides for the Finance Commission under Article 280.
73rd|Panchayats|74th|Municipalities|148|CAG|280|Finance Commission
Which is a Concurrent List subject?|Education|Defence|Currency|Foreign affairs|Both Parliament and state legislatures can make laws on education.
Which amendment gave constitutional recognition to urban municipalities?|74th|42nd|73rd|86th|The 74th concerns urban local government. The 73rd concerns Panchayats.
Which body recommends how divisible Union taxes should be shared?|Finance Commission|Election Commission|Supreme Court|Public Accounts Committee|Article 280 provides for a Finance Commission to recommend tax distribution.
Who supervises elections to the Lok Sabha?|Election Commission of India|State Election Commission|Finance Commission|NITI Aayog|Article 324 places elections to Parliament under the Election Commission of India.
`)
  chapter('ga', 'Indian economy', `
Sectors, GDP and value added
Primary activities collect natural resources, secondary activities turn them into goods and tertiary activities provide services. Gross domestic product, or GDP, measures the value of final goods and services produced inside a country over a period.
A farmer sells wheat for ₹20. Assume no purchased inputs.|A mill sells flour for ₹35, adding ₹15. A bakery sells the bread for ₹50, adding another ₹15.|Count ₹20 + ₹15 + ₹15 = ₹50. Adding every sale would count the wheat several times.
Nominal GDP uses current prices. Real GDP adjusts for price changes so you can compare how much was produced.
Farming|₹20 added|Milling|₹15 added|Baking|₹15 added|Final value|₹50
Which activity belongs to the tertiary sector?|Transport|Mining|Fishing|Steel production|Transport supplies a service. Mining and fishing collect resources.
A tailor buys cloth for ₹300 and sells a shirt for ₹550. With no other purchased inputs, how much value is added?|₹250|₹850|₹550|₹300|Subtract purchased inputs from output value. ₹550 − ₹300 = ₹250.
Which GDP measure adjusts for changes in prices?|Real GDP|Nominal GDP|GDP at current prices|Money value at current prices|Real GDP values production using a common price basis.

Prices, banks and the RBI
Inflation means a sustained increase in the general price level. The Consumer Price Index tracks a basket of consumer purchases. The Reserve Bank of India is the central bank. Commercial banks take deposits and provide credit.
Suppose a basket rises from ₹500 to ₹525. Its cost increased by ₹25.|Divide ₹25 by the old cost of ₹500 and multiply by 100. Inflation for that basket is 5%.|The policy repo rate influences how much short-term borrowing from the RBI costs banks. Higher rates can slow borrowing and spending.
Falling inflation can still mean rising prices. A fall from 6% to 4% means prices are rising more slowly.
Old cost|₹500|Increase|₹25|New cost|₹525|Change|5%
Which index tracks prices paid by consumers?|CPI|IIP|Sensex|HDI|The Consumer Price Index measures changes in the cost of a consumer basket.
When inflation falls from 7% to 3%, what generally happens to prices?|Rise more slowly|Fall by 4%|Remain constant|Rise by 10%|Inflation remains positive, so the general price level still rises.
Which institution conducts monetary policy in India?|RBI|Finance Commission|Election Commission|CAG|The RBI implements monetary policy. Its Monetary Policy Committee decides the policy rate.

Budget, taxes and economic reforms
The Union Budget lays out government receipts and spending. Income tax is a direct tax. GST is an indirect tax on supplies of goods and services. Fiscal policy uses taxes and spending, while monetary policy works through money and credit.
Imagine expenditure of ₹100 crore and receipts excluding borrowings of ₹82 crore.|The gap is ₹18 crore. This is the fiscal deficit, a measure of the government’s borrowing requirement.|For the reforms of 1991, group fewer controls under liberalisation, increased private ownership under privatisation and closer global links under globalisation.
Exclude borrowings from receipts when finding a fiscal deficit. Including loans would hide the gap they finance.
Spending|₹100 crore|Non-debt receipts|₹82 crore|Fiscal deficit|₹18 crore
Which is an indirect tax?|GST|Personal income tax|Corporate income tax|Tax on capital gains|GST is collected on taxable supplies of goods and services.
If expenditure is ₹80 crore and all non-debt receipts total ₹63 crore, what is the fiscal deficit?|₹17 crore|₹143 crore|₹63 crore|₹80 crore|The gap is 80 − 63 = 17 crore.
Reducing industrial licensing requirements is an example of what?|Liberalisation|Nationalisation|Deflation|Barter|Liberalisation reduces regulatory restrictions on economic activity.
`)
  chapter('ga', 'Everyday science', `
Motion, forces, work and power
Speed is distance divided by time. Velocity includes direction. Acceleration tells you how quickly velocity changes. Newton’s second law connects force, mass and acceleration through F = ma.
Push a 2 kg trolley with a net force of 6 newtons. Divide force by mass to get 3 m/s² of acceleration.|If a force of 6 N moves it 5 m along the force, the work done is 6 × 5 = 30 joules.|If that work takes 3 seconds, average power is 30 ÷ 3 = 10 watts.
A force can act without doing mechanical work on an object. If the object stays still, its displacement is zero.
Force|Newton|Work|Joule|Power|Watt|Speed|m/s
What force gives a 4 kg object an acceleration of 2 m/s²?|8 N|2 N|6 N|16 N|Multiply mass by acceleration. 4 × 2 = 8 N.
A machine does 200 J of work in 10 seconds. Find its average power.|20 W|2000 W|10 W|190 W|Power is work divided by time, so 200 ÷ 10 = 20 W.
What changes when a runner turns a corner at constant speed?|Velocity|Mass|Elapsed time per fixed metre|Speed|Velocity includes direction, which changes at a turn.

Heat, light and sound
Heat flows from warmer to cooler regions. Conduction transfers energy through nearby particles, convection moves warm fluid and radiation carries energy as waves. Sound needs matter to travel through. Light can cross a vacuum.
A metal spoon heats up in tea by conduction. Warm water circulating in the cup transfers heat by convection.|Sunlight reaches Earth by radiation. When light bounces off a mirror it reflects.|When light passes obliquely from air to water, its speed changes and it bends. Refraction makes a submerged pencil appear bent.
Pitch depends on frequency. A louder sound usually has greater amplitude. An echo is reflected sound.
Spoon|Conduction|Circulating water|Convection|Sunshine|Radiation|Bent pencil|Refraction
Which heat transfer process carries energy across a vacuum?|Radiation|Conduction|Convection|Diffusion|Electromagnetic radiation can travel through empty space.
What makes a swimming pool appear shallower from above?|Refraction|Echo|Convection|Magnetism|Light bends as it crosses from water into air, shifting the apparent image.
What determines the pitch of a sound most directly?|Frequency|Amplitude|Loudness|Duration|A higher vibration frequency gives a higher pitch.

Electricity and household circuits
Current is the rate of flow of charge. Voltage is the energy transferred per unit charge. Resistance opposes current. At a constant temperature, an ohmic resistor follows V = IR.
A 6 V source is connected across a 3 Ω resistor. Divide voltage by resistance to obtain 2 A.|Multiply voltage by current for power. This resistor converts 12 joules each second, or 12 W.|Home appliances connect in parallel so each branch receives the same supply voltage and operates independently.
A kilowatt-hour measures energy. A kilowatt measures power. A 1 kW device running for two hours uses 2 kWh.
Voltage|Volt|Current|Ampere|Resistance|Ohm|Energy|kWh
What is the current through a 4 Ω resistor with 12 V across it?|3 A|48 A|8 A|16 A|Current = 12 ÷ 4 = 3 A.
Why are home lights commonly wired in parallel?|They can operate independently|They all share one path|Each gets zero voltage|It eliminates all resistance|Separate branches let each light switch independently.
A 2 kW heater operates for three hours. How much energy does it consume?|6 kWh|5 kWh|1.5 kWh|0.67 kWh|Energy is power multiplied by time. 2 × 3 = 6 kWh.

Atoms, reactions, acids and bases
An atom has a central nucleus containing protons, with electrons around it. Most nuclei also contain neutrons. Ordinary hydrogen has one proton and no neutrons. The number of protons identifies the element. Chemical changes rearrange atoms into new substances. Physical changes leave the substance’s identity intact.
Melting ice changes solid water to liquid water. Rust forming on iron makes new substances through reactions with oxygen and moisture.|At room temperature, pH below 7 usually means an acidic solution, 7 is neutral at 25°C and above 7 is basic.|An acid and a base can neutralise each other. Hydrochloric acid and sodium hydroxide form sodium chloride and water.
An isotope has the same proton count but a different neutron count. Ions form when atoms gain or lose electrons.
Proton|Positive|Neutron|Neutral|Electron|Negative|Atomic number|Proton count
Two isotopes of carbon must have the same number of what?|Protons|Neutrons|Nucleons|Total nuclear particles|Every carbon atom has six protons. Isotopes differ in neutron number.
Which example is a chemical change?|Iron rusting|Wax melting|Glass breaking|Ice freezing|Rust is a new substance, while melting and freezing change physical state.
A solution at 25°C has a pH of 3. How should it be classified?|Acidic|Basic|Neutral|Always a pure element|At 25°C a pH below 7 indicates acidity.

Cells, nutrients and plants
The cell is the basic living unit. The nucleus in a typical plant or animal cell contains most of its DNA. Mitochondria release usable energy through respiration. Green plants also have chloroplasts, where photosynthesis occurs.
Roots absorb water and minerals. Xylem transports them upward through the plant.|Carbon dioxide enters leaves through tiny pores called stomata. With light, the plant makes sugars and releases oxygen.|Phloem moves sugars to growing or storage tissues. Animals use carbohydrates and fats for energy and proteins for growth and repair.
Plants respire during both day and night. Photosynthesis requires a source of light.
Nucleus|DNA|Chloroplast|Photosynthesis|Xylem|Water|Phloem|Sugars
What tissue carries water from plant roots towards leaves?|Xylem|Phloem|Epidermis|Muscle|Xylem transports water and dissolved minerals.
Which organelle is the main site of photosynthesis?|Chloroplast|Mitochondrion|Nucleus|Ribosome|Chloroplasts contain chlorophyll that absorbs light for photosynthesis.
Which gas enters a leaf to supply carbon for photosynthesis?|Carbon dioxide|Oxygen|Hydrogen|Helium|The plant uses carbon dioxide and water to make sugars.

The human body and circulation
Digestion breaks food into absorbable nutrients. The small intestine absorbs most nutrients, the lungs exchange gases and the heart pumps blood. Kidneys filter the blood and adjust its water and salt balance.
Follow oxygen-poor blood from the body to the right side of the heart. The pulmonary artery carries it to the lungs.|Blood gains oxygen, returns through pulmonary veins and enters the left side of the heart.|The left ventricle pumps it through the aorta to the body. Haemoglobin in red cells carries most of the oxygen.
Arteries carry blood away from the heart and veins carry it back. The direction defines the vessel type.
Right heart|To lungs|Lungs|Gas exchange|Left heart|To body|Body tissues|Use oxygen
Which vessel carries blood from the heart to the lungs?|Pulmonary artery|Pulmonary vein|Aorta|Vena cava|The pulmonary artery leaves the right ventricle for the lungs.
Which substance carries most oxygen in human blood?|Haemoglobin|Insulin|Bile|Amylase|Red blood cells contain haemoglobin, which binds oxygen.
Where does most absorption of digested nutrients occur?|Small intestine|Oesophagus|Large intestine|Mouth|Folds and villi give the small intestine a large absorbing surface.
`)
  chapter('ga', 'Environment and research', `
Food chains, habitats and conservation
A food chain tracks how energy moves. Producers such as grass use sunlight. Primary consumers eat plants and secondary consumers eat those animals. Decomposers break down dead material and return nutrients to the ecosystem.
Build a chain from grass to grasshopper to frog to snake. Each animal gets only part of the energy at the level below.|As a rough model, start with 1,000 units in plants. At 10% transfer the grasshopper level gets 100 and the frog level gets 10.|Protect a species in its natural habitat for in situ conservation. A seed bank is ex situ conservation.
Energy flows through a system while matter cycles. The 10% rule is an approximation for exam problems.
Grass|Producer|Grasshopper|Primary consumer|Frog|Secondary consumer|Snake|Tertiary consumer
In the chain grass to deer to tiger, which is the primary consumer?|Deer|Grass|Tiger|Soil|The deer eats the producer directly.
Using the 10% rule, 5,000 units in producers give how many units to secondary consumers?|50|500|5|5000|Two transfers give 5,000 × 0.1 × 0.1 = 50.
Which activity represents in situ conservation?|Protecting rhinos in Kaziranga|Storing seeds in a bank|Keeping animals in a zoo|Maintaining a laboratory gene collection|Kaziranga conserves rhinos within their natural ecosystem.

Climate, pollution and protected areas
Greenhouse gases such as carbon dioxide and methane absorb outgoing infrared radiation. Extra greenhouse gases cause additional warming. Stratospheric ozone shields Earth from much of the Sun’s harmful ultraviolet radiation.
Link warming to heat trapped in the lower atmosphere. Link ozone depletion to extra ultraviolet exposure.|For water pollution, trace fertiliser runoff to algal growth. Decomposers consume oxygen as the algae die, putting fish under stress.|For conservation maps, pair Gir with Gujarat, Kaziranga with Assam and the Indian Sundarbans with West Bengal.
The Montreal Protocol addresses ozone-depleting substances. The Paris Agreement addresses climate change.
Carbon dioxide|Warming|Ozone layer|UV absorption|Nutrient runoff|Algal bloom
Which agreement targets ozone-depleting substances?|Montreal Protocol|Paris Agreement|Ramsar Convention|CITES|The Montreal Protocol phases out substances such as CFCs that damage stratospheric ozone.
Which state contains Gir National Park, known for Asiatic lions?|Gujarat|Assam|Odisha|Rajasthan|Gir is in Gujarat’s Saurashtra region.
What often causes oxygen loss after a major algal bloom dies?|Decomposition by microbes|Faster photosynthesis at night|New glacier formation|Reduced gravity|Microbes use dissolved oxygen while breaking down dead algae.

Space science and Indian research
A satellite orbits another body. A lander reaches a surface and a rover travels across it. ISRO conducts Indian space missions, DRDO works on defence research and CSIR supports scientific and industrial research.
For Chandrayaan-3 in 2023, link the Moon with the Vikram lander and Pragyan rover.|For Aditya-L1, connect the Sun with observations from a halo orbit around the Sun–Earth L1 point.|For the Mars Orbiter Mission, associate Mangalyaan with Mars. Identify the destination before the vehicle.
The same organisation can launch a satellite and operate a lander. Use the mission name and scientific goal together.
Moon|Chandrayaan-3|Sun|Aditya-L1|Mars|Mangalyaan
Which component of Chandrayaan-3 moved on the lunar surface?|Pragyan|Vikram|Aditya|Mangalyaan|Pragyan was the rover carried by the Vikram lander.
What does Aditya-L1 primarily observe?|Sun|Moon|Mars|Saturn|Aditya-L1 is India’s dedicated solar observatory.
Which Indian organisation specialises in defence research and development?|DRDO|ISRO|RBI|NCERT|DRDO works on defence technology and research.
`)
  chapter('ga', 'Current affairs · 2026', `
January and February • Awards and the Budget
For each headline, make a short note with a date, institution, action and number. The January announcement approved 131 Padma awards for 2026. The February Union Budget set out plans for the 2026–27 financial year.
Add 5 Padma Vibhushan, 13 Padma Bhushan and 113 Padma Shri awards to confirm 131. Count a duo award as one.|Read the Budget estimate of a 4.3% fiscal deficit as a share of GDP. It was a projection for 2026–27.|Biopharma SHAKTI proposed ₹10,000 crore over five years to expand domestic biopharmaceutical manufacturing.
Separate a budget proposal from an actual amount spent. Make new dated cards from the latest official releases each week.
January|131 Padma awards|February|Union Budget|Deficit estimate|4.3% of GDP|Biopharma SHAKTI|Five years
How many Padma Vibhushan awards were approved in the January 2026 list?|5|13|113|131|The list included 5 Padma Vibhushan, 13 Padma Bhushan and 113 Padma Shri awards.
In the Union Budget estimates for 2026–27, what was the fiscal deficit as a share of GDP?|4.3%|4.4%|5.3%|3.4%|The initial 2026–27 estimate was 4.3%. The figure of 4.4% referred to 2025–26.
Which sector did the 2026–27 Biopharma SHAKTI proposal target?|Biopharmaceutical manufacturing|Rail freight|Shipbuilding|Telecommunications|The proposal supports domestic production of biologics and biosimilars.

February and March • World sport
For international tournaments, record the host, winner and individual award separately. Italy hosted the Milano Cortina Olympic Winter Games in February. In March, India won the ICC Men’s T20 World Cup in Ahmedabad.
Pair Milano Cortina with Italy and 6–22 February 2026.|In the 8 March cricket final India scored 255 for five, while New Zealand scored 159. Subtract to find the winning margin of 96 runs.|This was India’s third men’s T20 World Cup title. Sanju Samson was Player of the Tournament.
A tournament award covers the whole competition. Look for the exact words in the question before naming a player.
Winter Olympics|Italy|T20 final|Ahmedabad|Winner|India|Tournament award|Sanju Samson
Which country hosted the Milano Cortina Winter Olympics in 2026?|Italy|France|Canada|Japan|Milan and Cortina d’Ampezzo are in Italy.
Who lost to India in the 2026 ICC Men’s T20 World Cup final?|New Zealand|Australia|England|South Africa|India beat New Zealand by 96 runs in Ahmedabad.
Who was Player of the Tournament at the 2026 ICC Men’s T20 World Cup?|Sanju Samson|Jasprit Bumrah|Hardik Pandya|Rohit Sharma|The ICC named Sanju Samson for his performances across the tournament.

April to November • Science, culture and climate
Use each event to revisit a static topic. Link an April lunar mission to space science, a July heritage listing to Buddhist history and November climate talks to international environmental policy.
NASA’s Artemis II sent four astronauts around the Moon in Orion in April. The crew flew past the Moon and returned to Earth.|On 25 July, the Ancient Buddhist Site of Sarnath in Uttar Pradesh became India’s 45th UNESCO World Heritage property. The committee met in Busan, South Korea.|The UN climate conference COP31 took place in Antalya, Türkiye, in November. COP means Conference of the Parties.
These are selected events from 2026. Add newer reports to your revision routine and check the date of each fact.
April|Artemis II|July|Sarnath|November|COP31
Which spacecraft carried the astronauts on NASA’s Artemis II lunar flyby in April 2026?|Orion|Apollo 11|Voyager 1|Chandrayaan-3|The crew flew in Orion, launched by NASA’s Space Launch System.
Which site became India’s 45th UNESCO World Heritage property in July 2026?|Ancient Buddhist Site of Sarnath|Ajanta Caves|Hampi|Dholavira|The committee inscribed Sarnath during its 48th session in Busan.
Which city hosted the UN climate conference COP31 in 2026?|Antalya|Busan|Paris|Glasgow|COP31 was held in Antalya, Türkiye, in November 2026.
`)
  chapter('ga','Current affairs · 2026', `
December • National Energy Conservation Day
An award question may test the date, the organising body or its ministry. Group the details around one event. On 14 December 2026, the Vice President presented India’s energy conservation awards in New Delhi.
Begin with the purpose. The awards recognise efforts to reduce energy consumption.|Follow the chain. The Bureau of Energy Efficiency (BEE) organised the event under the Ministry of Power.|Separate the venue from the organiser. The ceremony took place at Vigyan Bhawan. A national painting competition also encouraged students to think about saving energy.
Connect the news to a science question. A 9 W lamp that gives the same light as a 60 W lamp saves 51 watt-hours in one hour.
Day|14 December|Organiser|BEE|Ministry|Power|City|New Delhi
When was National Energy Conservation Day observed in India in 2026?|14 December|5 June|22 April|16 September|The awards ceremony and conservation day took place on 14 December.
Which agency organised the 2026 National Energy Conservation Awards?|Bureau of Energy Efficiency|Central Water Commission|Central Pollution Control Board|Indian Bureau of Mines|BEE organised the event under the Ministry of Power.
Which ministry oversees the Bureau of Energy Efficiency?|Ministry of Power|Ministry of Coal|Ministry of Education|Ministry of Earth Sciences|The Ministry of Power oversees BEE. Remember the organiser and its ministry together.
`)
  chapter('ga','Geography and neighbours', `
South Asian and Bay of Bengal cooperation
Two regional organisations overlap. SAARC links eight South Asian countries. BIMSTEC brings together seven countries from South and Southeast Asia. The name refers to the Bay of Bengal, although some members have no coastline.
Write the common five first. Bangladesh, Bhutan, India, Nepal and Sri Lanka belong to both groups.|For SAARC add Afghanistan, Maldives and Pakistan. For BIMSTEC add Myanmar and Thailand.|Use the shared countries to count the total. Eight plus seven minus five gives ten different countries.
SAARC began in 1985 and has its secretariat in Kathmandu. The Bangkok Declaration established the regional initiative now called BIMSTEC in 1997.
SAARC only|3 countries|Both|5 countries|BIMSTEC only|2 countries
In which city is the SAARC Secretariat located?|Kathmandu|New Delhi|Thimphu|Colombo|The secretariat is in Nepal’s capital.
Which pair belongs to BIMSTEC but not SAARC?|Myanmar and Thailand|Bhutan and Nepal|India and Bangladesh|Pakistan and Maldives|Myanmar and Thailand connect the organisation with Southeast Asia.
Which declaration established the initiative now called BIMSTEC in 1997?|Bangkok Declaration|Rio Declaration|Tashkent Declaration|Delhi Declaration|The initial four members signed the Bangkok Declaration on 6 June 1997.
Which landlocked pair belongs to both SAARC and BIMSTEC?|Bhutan and Nepal|Nepal and Afghanistan|Bhutan and Myanmar|Maldives and Nepal|Bhutan and Nepal have no coastline and are part of both groups.
`)
  globalThis.newsSources = [
    ['December energy awards · PIB','https://www.pib.gov.in/PressReleasePage.aspx?PRID=2349525&lang=1&reg=3'],
    ['Regional organisations · Ministry of External Affairs','https://www.mea.gov.in/Uploads/PublicationDocs/34894_MEA_Annual_Report_English.pdf#page=167'],
    ['Founding declaration · BIMSTEC','https://bimstec.org/index.php/history'],
    ['Padma Awards 2026 · PIB','https://www.pib.gov.in/PressReleasePage.aspx?PRID=2218580&lang=2&reg=3'],
    ['Union Budget 2026–27 · Ministry of Finance','https://www.indiabudget.gov.in/doc/Budget_Speech.pdf#page=23'],
    ['Biopharma SHAKTI · PIB','https://www.pib.gov.in/PressReleasePage.aspx?PRID=2221451&lang=1&reg=1'],
    ['Milano Cortina · Olympics','https://support.olympics.com/hc/en-gb/articles/43002165477267-Where-and-when-will-the-2026-Olympic-Winter-Games-take-place'],
    ['T20 final · ICC','https://www.icc-cricket.com/news/live-india-new-zealand-chase-world-cup-glory'],
    ['Tournament award · ICC','https://www.icc-cricket.com/tournaments/mens-t20-world-cup-2026/news/sanju-samson-adjudged-t20-world-cup-player-of-the-tournament?appview=true'],
    ['Artemis II · NASA','https://www.nasa.gov/mission/artemis-ii/'],
    ['Sarnath inscription · PIB','https://www.pib.gov.in/PressReleasePage.aspx?PRID=2289399&lang=1&reg=3'],
    ['Sarnath · UNESCO','https://whc.unesco.org/en/list/927/'],
    ['COP31 · UN Climate Change','https://unfccc.int/cop31/about'],
    ['More government releases · PIB','https://www.pib.gov.in/']
  ]
  chapter('pc', 'Computer fundamentals', `
How a computer handles a task
Hardware is the physical equipment. Software is the set of instructions it follows. The central processing unit, or CPU, fetches instructions from memory, decodes their meaning and executes them.
Type 7 + 5 on a keyboard. The keyboard is an input device.|The control unit directs the work. The arithmetic logic unit, or ALU, performs the addition. Tiny registers hold working values.|The monitor displays 12 as output. Saving the answer writes it to persistent storage.
Registers are inside the processor. The control unit coordinates actions and the ALU handles calculations and comparisons.
Input|Keyboard|Processing|CPU|Output|Monitor|Storage|SSD
Which CPU part performs addition and logical comparisons?|ALU|Control unit|Power supply|Monitor|The arithmetic logic unit processes arithmetic and logical operations.
Which sequence describes a basic CPU instruction cycle?|Fetch, decode, execute|Print, save, load|Execute, print, scan|Upload, send, save|The processor obtains an instruction, interprets it and then carries it out.
Which item is software?|Operating system|Keyboard|Motherboard|Scanner|An operating system is a collection of programs. The other options are physical devices.

Devices, ports and connectors
Input devices send information to the computer. Output devices present results. A touchscreen does both. A port connects a device or cable to the computer. Choose a connector by the job it must do.
A scanner converts a paper page into an image. A printer converts a digital page back to paper.|A USB port can connect a mouse or flash drive. HDMI can carry digital video and sound to a monitor.|A common wired network uses an Ethernet cable with an RJ45-style connector. Bluetooth connects nearby devices without that cable.
A physical socket is different from a network port number used by software. Look at whether the question mentions a cable or a service.
Scanner|Input|Printer|Output|HDMI|Audio and video|Ethernet|Network
Which device is both input and output?|Touchscreen|Microphone only|Printer only|Speaker|A touchscreen displays images and senses touches.
Which connection commonly carries digital video and audio to a television?|HDMI|PS/2|VGA only|RJ11|HDMI can transmit picture and sound in one cable.
Which device turns a printed photograph into a digital image?|Scanner|Projector|Plotter|Speaker|A scanner captures an image from a physical original.

Bits, bytes and the memory hierarchy
A bit holds 0 or 1. Eight bits form a byte. Registers and cache keep frequently needed data close to the CPU. RAM stores active programs and usually loses its contents without power. ROM and flash memory retain data without power.
A file contains 2 KiB. One kibibyte contains 1,024 bytes, so the file has 2,048 bytes.|Multiply by 8 to get 16,384 bits.|When you open a file, the computer loads working data into RAM. Save your edits to persistent storage such as an SSD.
Lowercase b usually means bits and uppercase B means bytes. In decimal units 1 kB = 1,000 bytes. The binary unit KiB means 1,024 bytes.
1 byte|8 bits|1 KiB|1,024 bytes|1 MiB|1,024 KiB|1 GiB|1,024 MiB
How many bits are in 12 bytes?|96|24|48|144|One byte contains eight bits, so 12 × 8 = 96.
Which memory normally loses active data when power is removed?|RAM|Flash drive|ROM|SSD|Ordinary working RAM is volatile. It needs power to retain data.
Which memory helps the CPU avoid repeated trips to slower main memory?|Cache|DVD|Hard disk|Magnetic tape|Cache holds frequently needed data close to the processor.

Storage and backups
A hard disk drive uses spinning magnetic platters. A solid-state drive uses flash memory. Optical discs such as DVDs use a laser. A backup is a recoverable extra copy of important data.
Keep the working copy of your study notes on the laptop.|Make a separate backup on an external drive and keep another protected copy away from the laptop.|Practise restoring one file. This checks that the backup really works.
A shortcut points to the original file. Copying a shortcut alone does not preserve the contents. Synchronised deletions can also affect multiple devices.
HDD|Magnetic|SSD|Flash|DVD|Optical|Backup|Recovery copy
Which storage medium reads data using a laser?|DVD|HDD|RAM|USB flash drive|DVDs store information on an optical surface read with a laser.
Which item usually has no spinning platters?|SSD|Traditional hard disk|DVD in use|Audio CD in use|An SSD stores data electronically in flash memory.
Which action gives the strongest evidence that a backup is usable?|Restore a sample file and open it|Check the shortcut icon|Rename the original|Empty the Recycle Bin|Restoring and opening a sample checks whether the data can be recovered.
`)
  chapter('pc', 'Windows and files', `
Operating systems and File Explorer
An operating system manages applications, files, memory and devices. Windows is an operating system. File Explorer lets you browse folders, move items and see file properties. A path describes the route to a file.
Press Windows + E to open File Explorer. Open Documents and press Ctrl + Shift + N to create a folder.|Name the folder Revision. In it, save an Excel workbook called Scores.xlsx. The extension indicates the file type.|Select the file and press F2 to rename it. The folder, filename and extension help you find it again.
Changing a filename extension does not convert the file format. Use Save As or Export for a real conversion.
Windows + E|File Explorer|Ctrl + Shift + N|New folder|F2|Rename|Alt + Enter|Properties
What manages memory and schedules programs on a computer?|Operating system|Word document|Mouse pad|Presentation slide|The operating system controls resources used by programs.
Which Windows shortcut opens File Explorer?|Windows + E|Ctrl + E|Alt + E|Windows + L|The Windows key with E opens the file browser. Windows + L locks the computer.
Which key renames a selected file in Windows File Explorer?|F2|F5|Esc|F11|F2 activates editing of the selected name.

Copy, move, find and undo
The clipboard temporarily holds information you copy or cut. Copy and paste leaves the original in place. Cut and paste moves a file or moves selected text between locations.
Select a file, press Ctrl + C, open another folder and press Ctrl + V. A second copy appears.|To move the original, use Ctrl + X and then Ctrl + V in the destination folder.|In a document, Ctrl + F finds text and Ctrl + Z reverses a recent editable action. Alt + Tab switches between open windows.
Ctrl + A selects all items in the active area. Check which window or text box has focus before using a shortcut.
Ctrl + C|Copy|Ctrl + X|Cut|Ctrl + V|Paste|Ctrl + Z|Undo
Which pair copies a file and leaves the original in place?|Ctrl + C then Ctrl + V|Ctrl + X then Ctrl + V|Ctrl + A then Delete|Alt + Tab then F2|Copy puts a duplicate on the clipboard. Paste creates the new copy.
Which shortcut switches between open Windows apps?|Alt + Tab|Ctrl + P|Ctrl + Z|Windows + L|Alt + Tab changes the active application window.
Which command reverses an accidental edit in Word?|Ctrl + Z|Ctrl + S|Ctrl + F|Ctrl + V|Ctrl + Z invokes Undo. Save and Find have different roles.
`)
  chapter('pc', 'Microsoft Office', `
Word documents and mail merge
Word processes text. A document can contain paragraphs, tables, pictures, headers and footers. Character formatting changes letters. Paragraph formatting controls alignment, indentation and line spacing.
To prepare a letter, select its heading and press Ctrl + B for bold. Use Ctrl + E to centre the paragraph.|Use a page break with Ctrl + Enter to start a fresh page. Use the footer for page numbers.|For letters to many students, combine a single letter template with a list of names using Mail Merge. Save the editable file as .docx.
A header repeats at the top of pages and a footer at the bottom. Check the print preview with Ctrl + P before printing.
Ctrl + B|Bold|Ctrl + E|Centre|Ctrl + Enter|Page break|Ctrl + S|Save
Which Word feature creates personalised letters from a table of names?|Mail Merge|Word Count|Thesaurus|Track Changes|Mail Merge combines a main document with records from a data source.
Which is a modern Word document extension?|.docx|.xlsx|.pptx|.mp3|Word uses .docx for a standard editable document.
What does Ctrl + Enter insert in a standard Word document?|Page break|New comment|Bold text|Print preview|The shortcut starts a new page at the cursor.

Excel cells, ranges and calculations
An Excel workbook contains worksheets. Letters identify columns and numbers identify rows. Cell B3 is in column B and row 3. A range includes its start and end cells. A formula begins with an equals sign.
Put 12, 15 and 18 in B2, B3 and B4. Enter =SUM(B2:B4) to add the three scores and get 45.|Enter =AVERAGE(B2:B4) to get 45 ÷ 3 = 15.|Use =MAX(B2:B4) for 18 or =MIN(B2:B4) for 12. COUNT counts numeric entries and COUNTA counts non-empty entries.
An empty cell is ignored by AVERAGE, while a numeric zero counts. Enter the true value when practising.
B2|12|B3|15|B4|18|Average|15
A1 to A3 contain 8, 10 and 12. What does =AVERAGE(A1:A3) return?|10|30|12|8|Sum 8 + 10 + 12 = 30, then divide by the three values.
Which function counts only numeric entries in a range?|COUNT|COUNTA|SUM|MAX|COUNT counts numbers. COUNTA also counts non-empty text cells.
How many cells does the rectangular range A1:C4 include?|12|7|4|3|The range covers three columns and four rows, or 3 × 4 cells.

Excel references, IF and filtering
Relative references move when you copy a formula. A dollar sign fixes the following row or column. The IF function checks a condition and chooses between two results. A filter displays only rows that meet a condition.
Suppose B2 holds 60 and E1 holds 2. Enter =B2*$E$1 to obtain 120.|Copy the formula down one row. B2 becomes B3 and $E$1 stays fixed.|Use =IF(B2>=50,"Pass","Review") to display Pass for 60. Filter for Review to see only scores that need more work.
Sort changes the order of rows. Filter temporarily hides rows. Keep a whole record together when sorting.
B2|Both move|$B$2|Both fixed|B$2|Row fixed|$B2|Column fixed
What is =A2*$D$1 after copying it down one row?|=A3*$D$1|=A2*$D$2|=B2*$E$1|=A3*$D$2|A2 moves down to A3. The two dollar signs keep D1 fixed.
If A1 contains 50, what does =IF(A1>=50,"Yes","No") display?|Yes|No|50|0|The condition includes equality. A value of 50 meets it.
Which Excel feature shows only records from one city while keeping other rows in the sheet?|Filter|Delete|Merge cells|Page break|A filter hides records that do not match the selected condition.

PowerPoint slides and shows
PowerPoint organises a presentation as slides. Layouts arrange text and images, themes set a shared look and Slide Master controls repeating design details. Standard presentations use the .pptx extension.
Press Ctrl + M to add a new slide. Pick a layout with a title and a picture.|Apply an animation to make a label appear within the slide. A transition controls how you move between slides.|In desktop PowerPoint for Windows, press F5 to play from the start or Shift + F5 to play from the current slide. Esc ends the show.
A transition belongs to a slide change. An animation belongs to an object on a slide.
Ctrl + M|Add slide|F5|Play from start|Shift + F5|Play from here|Esc|End show
Which effect controls a change from one slide to the next?|Transition|Font size|Spell check|Cell formula|A transition runs between slides. Animations affect individual objects.
Which shortcut starts the show from the current slide in PowerPoint for Windows?|Shift + F5|F5|Ctrl + M|Ctrl + N|Shift + F5 starts at the selected slide, while F5 starts at the beginning.
What controls repeated design elements across many PowerPoint layouts?|Slide Master|Status bar|Find command|Clipboard|Slide Master provides common design settings that layouts inherit.
`)
  chapter('pc', 'Internet and communication', `
Web browsing, searching and transfers
A browser such as Edge opens web pages. A search engine indexes pages and helps you find them. A URL is a web address. Its domain identifies the site and the path points to a resource.
Enter ssc.gov.in in the browser address bar to reach the Commission’s website.|To narrow a search, put an exact phrase in quotation marks. Add site:ssc.gov.in to focus results on that domain.|Saving a notice from the web to your device is a download. Sending a document from your device to a portal is an upload.
Judge the direction of data from your device’s point of view. Refreshing a page reloads it, while bookmarking saves its address.
Browser|Opens pages|Search engine|Finds pages|Download|To device|Upload|From device
You send a photo from your computer to a form on a website. What is this called?|Upload|Download|Bookmark|Print|The file leaves your device for a remote service.
Which item is a web browser?|Microsoft Edge|Microsoft Excel|Windows Explorer|Paint|Edge displays web pages. File Explorer browses local files.
Which search operator narrows results to a specific domain?|site:|plus:|print:|folder:|Use site: followed directly by the domain name.

Email, attachments and account management
An email address connects a mailbox name with its domain using @. The To field lists primary recipients. Cc sends visible copies. Bcc hides those recipients’ addresses from other recipients. An attachment travels with the message.
Draft a message with a short subject and attach the correct file. An unfinished message belongs in Drafts.|For a notice to unrelated students, use Bcc to keep their addresses private from one another.|After sending, check Sent. Reply goes to the sender, Reply All includes other visible recipients and Forward sends the content onwards.
SMTP is commonly used to send mail. IMAP keeps mail folders synchronised across devices. POP3 is traditionally used to retrieve messages.
To|Direct recipient|Cc|Visible copy|Bcc|Hidden copy|Drafts|Unsent messages
Which field hides a list of recipients from one another?|Bcc|Cc|To|Subject|Blind carbon copy conceals the addresses entered in Bcc.
Which protocol is commonly used to send email?|SMTP|IMAP|POP3|DNS|SMTP transfers outgoing messages. IMAP and POP3 are used to access incoming mail.
Where does an unfinished saved email normally appear?|Drafts|Sent|Spam|Trash|Drafts stores messages you have started but have yet to send.

Networks, addresses and protocols
A local area network or LAN connects devices in a limited area. A wide area network or WAN spans larger distances. A switch connects devices within a LAN, a router moves traffic between networks and a wireless access point provides Wi-Fi access.
When you request a website, DNS looks up the domain name to find its network address.|The router forwards data between your network and others. IP supplies addressing and TCP provides reliable, ordered delivery for connections using it.|HTTPS uses encryption to protect data in transit between the browser and the site. Check the domain too, because a fake site can also use HTTPS.
Remember each device by its main job. A modem handles signals on the access link, and a combined home box can perform several roles.
Switch|Within a LAN|Router|Between networks|DNS|Name lookup|HTTPS|Protected web traffic
Which device routes packets between different networks?|Router|Keyboard|Printer|Monitor|A router selects a path to another network.
Which service translates a domain name into an IP address?|DNS|SMTP|USB|HTML|The Domain Name System provides records that map names to addresses.
What is the usual scope of a LAN?|A limited area such as an office|Every country in the world|Only a single keyboard|Only an individual file|A LAN connects devices over a relatively small area, such as an office.
`)
  chapter('pc', 'Digital safety', `
Threats and protective measures
Malware means harmful software. A virus attaches to a host file. A worm can spread independently. A Trojan disguises itself as useful software. Ransomware may block access to data and demand payment. Unauthorised access can expose or alter information.
An unexpected message creates urgency and asks you to sign in through a link. Treat it as possible phishing.|Avoid the link and open the service independently using its genuine app or known address. Report the suspicious message.|Use unique passwords, multi-factor authentication and updates. A firewall filters network traffic and anti-malware tools check for harmful software.
Phishing manipulates people. A virus, worm or Trojan is software. A phishing message can also carry a harmful attachment.
Virus|Host file|Worm|Self-spreading|Trojan|Disguise|Phishing|Deceptive message
Which type of malware can spread independently across networks?|Worm|Text document|Firewall|Spreadsheet formula|A worm can copy itself between systems without attaching to a host file.
What is software that pretends to be a helpful utility while hiding malicious behaviour called?|Trojan|Printer driver by definition|Firewall|Search engine|The defining feature of a Trojan is its deceptive appearance.
What is a firewall’s primary purpose?|Control network traffic using rules|Make screen images brighter|Print reports|Increase hard disk capacity|A firewall allows or blocks traffic according to configured rules.

E-banking and safe payments
E-banking provides services such as balance checks and transfers through a bank’s digital channels. A one-time password, or OTP, is valid for a limited use. A UPI PIN authorises actions such as paying from an account.
Imagine selling a book online. A stranger sends a payment request and says to enter your PIN to receive the price.|Read the action. Approving a collect request can send money from your account. Receiving an ordinary UPI transfer requires no PIN from you.|Decline the unexpected request and verify credits inside your genuine banking app. Contact your bank through its official channel if anything looks wrong.
Keep PINs, passwords and OTPs private. Review the payee and amount before confirming any transfer, then sign out on shared equipment.
Receive transfer|Check credit|Pay someone|Verify payee|Unexpected request|Decline and verify
Which secret should be shared with a person claiming to be a bank officer?|None of these|UPI PIN|Banking password|OTP|Genuine support should never need you to disclose your authentication secrets.
A buyer asks you to enter a UPI PIN to receive an ordinary payment. What should you do?|Decline the request and check the account|Enter the PIN at once|Share the OTP|Install the buyer’s unknown app|A collect request can debit your account. Receiving a normal transfer requires no UPI PIN from you.
What does OTP stand for in online banking?|One-time password|Open transfer plan|Online tax profile|Official transaction page|An OTP is a temporary authentication code for a limited use.
`)
})()
