// Trivia question database — Seinfeld & Andy Griffith Show
// Each question has: id, category, categoryLabel, show, question, options, correctIndex, funFact

export const CATEGORIES = [
  { id: 'sf-characters', label: 'Seinfeld: Characters & Quotes', show: 'seinfeld', color: '#E87F3A' },
  { id: 'sf-episodes',   label: 'Seinfeld: Episodes & Plot',     show: 'seinfeld', color: '#4A90D9' },
  { id: 'sf-nyc',        label: 'Seinfeld: NYC & Culture',       show: 'seinfeld', color: '#8B5CF6' },
  { id: 'ag-characters', label: 'Andy Griffith: Characters',      show: 'andygriffith', color: '#34D399' },
  { id: 'ag-episodes',   label: 'Andy Griffith: Episodes & Plot', show: 'andygriffith', color: '#FBBF24' },
  { id: 'ag-mayberry',   label: 'Andy Griffith: Mayberry Life',   show: 'andygriffith', color: '#F472B6' },
];

export const QUESTIONS = [
  // ===== SEINFELD: CHARACTERS & QUOTES =====
  {
    id: 1,
    category: 'sf-characters',
    show: 'seinfeld',
    question: "What is Kramer's first name?",
    options: ["Cosmo", "Karl", "Kenneth", "Kevin"],
    correctIndex: 0,
    funFact: "Kramer's first name wasn't revealed until Season 6, Episode 14: 'The Switch'."
  },
  {
    id: 2,
    category: 'sf-characters',
    show: 'seinfeld',
    question: "What is George Costanza's fake occupation that he tells people?",
    options: ["Architect", "Marine biologist", "Importer/Exporter", "All of the above"],
    correctIndex: 3,
    funFact: "George claimed all three professions at various points throughout the series."
  },
  {
    id: 3,
    category: 'sf-characters',
    show: 'seinfeld',
    question: "What is Newman's occupation?",
    options: ["Accountant", "Postal worker", "Bus driver", "Lawyer"],
    correctIndex: 1,
    funFact: "Newman is a United States postal worker, and Jerry often greets him with a disdainful 'Hello, Newman.'"
  },
  {
    id: 4,
    category: 'sf-characters',
    show: 'seinfeld',
    question: "Which character is known for saying 'Yada, yada, yada'?",
    options: ["Elaine", "George's girlfriend Marcy", "Jerry", "Kramer"],
    correctIndex: 1,
    funFact: "The phrase was popularized in Season 8, Episode 19: 'The Yada Yada'. George's girlfriend used it to skip over important details."
  },
  {
    id: 5,
    category: 'sf-characters',
    show: 'seinfeld',
    question: "What is the name of Elaine's boss at the J. Peterman catalog?",
    options: ["J. Peterman", "Mr. Lippman", "Mr. Pitt", "Mr. Kruger"],
    correctIndex: 0,
    funFact: "J. Peterman was played by John O'Hurley. The character was based on the real J. Peterman catalog founder."
  },
  {
    id: 6,
    category: 'sf-characters',
    show: 'seinfeld',
    question: "What phrase does the Soup Nazi say to refuse service?",
    options: ["Get out!", "No soup for you!", "You're banned!", "Next!"],
    correctIndex: 1,
    funFact: "The Soup Nazi was based on a real NYC soup vendor named Al Yeganeh, who ran a shop called Soup Kitchen International."
  },
  {
    id: 7,
    category: 'sf-characters',
    show: 'seinfeld',
    question: "What is George's mother's first name?",
    options: ["Estelle", "Dorothy", "Helen", "Marie"],
    correctIndex: 0,
    funFact: "Estelle Costanza was played by Estelle Harris, whose signature shrieking voice became iconic on the show."
  },

  // ===== SEINFELD: EPISODES & PLOT =====
  {
    id: 8,
    category: 'sf-episodes',
    show: 'seinfeld',
    question: "In 'The Contest', what are the four characters competing to be?",
    options: ["Most frugal", "Master of their domain", "Best liar", "Most popular"],
    correctIndex: 1,
    funFact: "'The Contest' is widely considered one of the greatest sitcom episodes ever. The word 'masturbation' was never actually used."
  },
  {
    id: 9,
    category: 'sf-episodes',
    show: 'seinfeld',
    question: "What did George pull out of the whale's blowhole in 'The Marine Biologist'?",
    options: ["A Titleist golf ball", "A tennis ball", "A rubber duck", "A baseball"],
    correctIndex: 0,
    funFact: "The golf ball was hit into the ocean by Kramer, who had been practicing his drive at the beach."
  },
  {
    id: 10,
    category: 'sf-episodes',
    show: 'seinfeld',
    question: "In the series finale, what are the four main characters charged with?",
    options: ["Trespassing", "Violating the Good Samaritan Law", "Public disturbance", "Fraud"],
    correctIndex: 1,
    funFact: "The finale brought back dozens of recurring characters as witnesses testifying against the group."
  },
  {
    id: 11,
    category: 'sf-episodes',
    show: 'seinfeld',
    question: "In 'The Puffy Shirt', what was Jerry forced to wear on the Today Show?",
    options: ["A pirate-style puffy shirt", "A tuxedo", "A clown suit", "A cowboy hat"],
    correctIndex: 0,
    funFact: "Jerry agreed to wear it because Kramer's girlfriend was a 'low talker' and he couldn't hear what she said."
  },
  {
    id: 12,
    category: 'sf-episodes',
    show: 'seinfeld',
    question: "What was 'The Bet' (or 'The Deal') about between Jerry and Elaine?",
    options: ["Who could hold their breath longer", "Whether they could be friends with benefits", "Who would get the apartment", "A race around the block"],
    correctIndex: 1,
    funFact: "Jerry and Elaine tried to add physical intimacy to their friendship while maintaining 'this, that, and the other' rules."
  },
  {
    id: 13,
    category: 'sf-episodes',
    show: 'seinfeld',
    question: "What holiday does Frank Costanza invent?",
    options: ["Franksgiving", "Festivus", "Costanza Day", "The Airing of Grievances Day"],
    correctIndex: 1,
    funFact: "Festivus features an unadorned aluminum pole, the Airing of Grievances, and Feats of Strength. It's celebrated on December 23rd."
  },

  // ===== SEINFELD: NYC & CULTURE =====
  {
    id: 14,
    category: 'sf-nyc',
    show: 'seinfeld',
    question: "What is the name of the coffee shop where the gang regularly meets?",
    options: ["Central Perk", "Monk's Cafe", "The Brew House", "Joe's Diner"],
    correctIndex: 1,
    funFact: "Monk's Cafe exterior was based on Tom's Restaurant on Broadway and West 112th Street in Manhattan."
  },
  {
    id: 15,
    category: 'sf-nyc',
    show: 'seinfeld',
    question: "What professional sports team does George Costanza work for?",
    options: ["New York Mets", "New York Yankees", "New York Knicks", "New York Rangers"],
    correctIndex: 1,
    funFact: "George gets hired as an assistant to the traveling secretary for the New York Yankees and somehow keeps the job despite total incompetence."
  },
  {
    id: 16,
    category: 'sf-nyc',
    show: 'seinfeld',
    question: "On which street does Jerry's apartment building reside?",
    options: ["West 81st Street", "East 72nd Street", "West 66th Street", "Park Avenue"],
    correctIndex: 0,
    funFact: "Jerry's address is 129 West 81st Street, Apartment 5A. The building shown in exterior shots is actually at 757 New Hampshire Ave in Los Angeles."
  },
  {
    id: 17,
    category: 'sf-nyc',
    show: 'seinfeld',
    question: "What is the name of the muffin shop Elaine's old boss opens?",
    options: ["Top of the Muffin", "Muffin Tops", "Just Tops", "Top of the Muffin to You!"],
    correctIndex: 3,
    funFact: "Mr. Lippman opens 'Top of the Muffin to You!' selling only muffin tops, which was originally Elaine's idea."
  },
  {
    id: 18,
    category: 'sf-nyc',
    show: 'seinfeld',
    question: "Which real New York landmark does Kramer get a job as a tour guide at (badly)?",
    options: ["Statue of Liberty", "Peterman Reality Tour", "Yankee Stadium", "The Hamptons"],
    correctIndex: 1,
    funFact: "Kramer ran the 'Peterman Reality Tour' taking tourists around New York to show them his real-life experiences that inspired the J. Peterman catalog stories."
  },
  {
    id: 19,
    category: 'sf-nyc',
    show: 'seinfeld',
    question: "What is the name of the movie Jerry and George pitch to NBC?",
    options: ["Nothing", "Jerry", "The Show", "Prognosis Negative"],
    correctIndex: 1,
    funFact: "Jerry and George pitch a 'show about nothing' to NBC. The show-within-a-show was called 'Jerry', mirroring Seinfeld itself."
  },

  // ===== ANDY GRIFFITH: CHARACTERS =====
  {
    id: 20,
    category: 'ag-characters',
    show: 'andygriffith',
    question: "What is Barney Fife's middle name?",
    options: ["Oliver", "Milton", "Eugene", "Bernard"],
    correctIndex: 0,
    funFact: "Barney Oliver Fife was played by Don Knotts, who won five Emmy Awards for the role."
  },
  {
    id: 21,
    category: 'ag-characters',
    show: 'andygriffith',
    question: "What is Aunt Bee's full first name?",
    options: ["Beatrice", "Bernadette", "Belinda", "Barbara"],
    correctIndex: 0,
    funFact: "Aunt Beatrice 'Bee' Taylor was played by Frances Bavier, who later moved to Siler City, North Carolina — near the fictional Mayberry."
  },
  {
    id: 22,
    category: 'ag-characters',
    show: 'andygriffith',
    question: "Why is Otis Campbell regularly in the Mayberry jail?",
    options: ["Petty theft", "Public intoxication", "Speeding", "Disturbing the peace"],
    correctIndex: 1,
    funFact: "Otis was the town drunk who would let himself into the jail to sleep it off, often locking himself in his cell."
  },
  {
    id: 23,
    category: 'ag-characters',
    show: 'andygriffith',
    question: "What is Floyd Lawson's occupation in Mayberry?",
    options: ["Barber", "Mayor", "Pharmacist", "Mechanic"],
    correctIndex: 0,
    funFact: "Floyd the barber was played by Howard McNear. The barbershop was one of Mayberry's central gathering places."
  },
  {
    id: 24,
    category: 'ag-characters',
    show: 'andygriffith',
    question: "What is the name of Andy Taylor's son?",
    options: ["Ronny", "Opie", "Tommy", "Bobby"],
    correctIndex: 1,
    funFact: "Opie Taylor was played by Ron Howard, who went on to become a legendary film director (A Beautiful Mind, Apollo 13)."
  },
  {
    id: 25,
    category: 'ag-characters',
    show: 'andygriffith',
    question: "Who is Ernest T. Bass known for throwing at people and buildings?",
    options: ["Tomatoes", "Rocks", "Eggs", "Water balloons"],
    correctIndex: 1,
    funFact: "Ernest T. Bass was a wild mountain man played by Howard Morris who would throw rocks through windows to get attention."
  },
  {
    id: 26,
    category: 'ag-characters',
    show: 'andygriffith',
    question: "What was Gomer Pyle's catchphrase?",
    options: ["Shazam!", "Golly!", "Well I'll be!", "Surprise, surprise, surprise!"],
    correctIndex: 3,
    funFact: "Gomer Pyle, played by Jim Nabors, was so popular he got his own spin-off show: 'Gomer Pyle, U.S.M.C.'"
  },

  // ===== ANDY GRIFFITH: EPISODES & PLOT =====
  {
    id: 27,
    category: 'ag-episodes',
    show: 'andygriffith',
    question: "How many bullets was Barney Fife allowed to carry?",
    options: ["None", "One", "Two", "Six"],
    correctIndex: 1,
    funFact: "Andy only allowed Barney to carry one bullet, which he kept in his shirt pocket. Barney would frequently shoot it accidentally."
  },
  {
    id: 28,
    category: 'ag-episodes',
    show: 'andygriffith',
    question: "What document does Barney memorize (and recite frequently) throughout the show?",
    options: ["The Gettysburg Address", "The Preamble to the Constitution", "The Bill of Rights", "The Declaration of Independence"],
    correctIndex: 1,
    funFact: "Barney's proud recitation of the Preamble became one of the show's most beloved running gags."
  },
  {
    id: 29,
    category: 'ag-episodes',
    show: 'andygriffith',
    question: "What musical instrument does Andy Taylor play on the show?",
    options: ["Banjo", "Guitar", "Harmonica", "Fiddle"],
    correctIndex: 1,
    funFact: "Andy Griffith was a talented musician in real life and genuinely played guitar on the show."
  },
  {
    id: 30,
    category: 'ag-episodes',
    show: 'andygriffith',
    question: "What is the name of Barney's girlfriend throughout most of the series?",
    options: ["Thelma Lou", "Mary Grace", "Helen", "Juanita"],
    correctIndex: 0,
    funFact: "Thelma Lou was played by Betty Lynn. Barney also had a mysterious phone relationship with a waitress named Juanita."
  },
  {
    id: 31,
    category: 'ag-episodes',
    show: 'andygriffith',
    question: "What was the name of the episode where Opie accidentally kills a mother bird?",
    options: ["Opie the Birdman", "Opie's Pet", "Opie and the Songbird", "Opie's Lesson"],
    correctIndex: 0,
    funFact: "'Opie the Birdman' is one of the most emotional episodes. Andy makes Opie raise the baby birds as a life lesson about responsibility."
  },
  {
    id: 32,
    category: 'ag-episodes',
    show: 'andygriffith',
    question: "What name does Barney give to the squad car?",
    options: ["Old Bessie", "The Cruiser", "Car 1", "The Blue Streak"],
    correctIndex: 2,
    funFact: "The squad car in Mayberry was always referred to as 'Car 1' — fitting for a town that only needed one police car."
  },

  // ===== ANDY GRIFFITH: MAYBERRY LIFE =====
  {
    id: 33,
    category: 'ag-mayberry',
    show: 'andygriffith',
    question: "In what state is the fictional town of Mayberry located?",
    options: ["Virginia", "North Carolina", "Georgia", "Tennessee"],
    correctIndex: 1,
    funFact: "Mayberry is in North Carolina, inspired by Andy Griffith's real hometown of Mount Airy, NC, which now has Mayberry-themed attractions."
  },
  {
    id: 34,
    category: 'ag-mayberry',
    show: 'andygriffith',
    question: "What is the name of the gas station in Mayberry?",
    options: ["Goober's Garage", "Wally's Filling Station", "Mayberry Gas & Go", "Taylor's Service Station"],
    correctIndex: 1,
    funFact: "Wally's Filling Station was run by Wally, but was often staffed by Goober Pyle (Gomer's cousin)."
  },
  {
    id: 35,
    category: 'ag-mayberry',
    show: 'andygriffith',
    question: "What activity do Andy and Opie do in the show's famous opening credits?",
    options: ["Walk to school", "Go fishing", "Ride bicycles", "Play catch"],
    correctIndex: 1,
    funFact: "The iconic opening shows Andy and Opie walking to the fishing hole, with 'The Fishin' Hole' (aka the show's whistling theme) playing."
  },
  {
    id: 36,
    category: 'ag-mayberry',
    show: 'andygriffith',
    question: "What is the name of the lake near Mayberry?",
    options: ["Lake Mayberry", "Myers Lake", "Tucker Lake", "Crystal Lake"],
    correctIndex: 1,
    funFact: "Myers Lake was a frequent hangout mentioned on the show where characters would go for recreation."
  },
  {
    id: 37,
    category: 'ag-mayberry',
    show: 'andygriffith',
    question: "What is Aunt Bee famous for making (that everyone pretends to like)?",
    options: ["Her pickles", "Her meatloaf", "Her pie", "Her casserole"],
    correctIndex: 0,
    funFact: "In 'The Pickle Story', Aunt Bee's homemade pickles are terrible, but Andy and Barney can't bring themselves to tell her."
  },
  {
    id: 38,
    category: 'ag-mayberry',
    show: 'andygriffith',
    question: "What is the name of Mayberry's only hotel/boarding house?",
    options: ["The Mayberry Arms", "The Mayberry Hotel", "Mrs. Mendelbright's Boarding House", "The Taylor Inn"],
    correctIndex: 2,
    funFact: "Mrs. Mendelbright ran the boarding house where various visiting characters would stay."
  },
  {
    id: 39,
    category: 'ag-mayberry',
    show: 'andygriffith',
    question: "What organization does Andy Taylor serve as sheriff for?",
    options: ["Mayberry Police Dept", "Mayberry County Sheriff's Office", "Raleigh County Sheriff", "Mount Pilot PD"],
    correctIndex: 1,
    funFact: "Andy was the Sheriff of Mayberry, and the nearby bigger town of Mount Pilot was often referenced as the 'big city'."
  },
];
