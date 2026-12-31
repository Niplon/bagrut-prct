// Built from content.py by build.py. Original texts in the format of the Bagrut papers.
const SETS = [
 {
  "id": "a1",
  "paper": "A",
  "n": 1,
  "parts": [
   {
    "title": "The School Garden",
    "paras": [
     [
      "Nina Walsh is a cook in a small school in Ireland.",
      "Three years ago, she saw that many pupils did not eat the vegetables on their plates.",
      "“Every day, I threw good food in the bin,” she says.",
      "“I felt sad, and I wanted to do something about it.”"
     ],
     [
      "Behind the school there was an empty piece of land.",
      "Nina asked the school principal if she could use it, and he agreed.",
      "Then she invited pupils to help her plant tomatoes, carrots and beans.",
      "On the first day, only four pupils came.",
      "Today, more than fifty pupils work in the garden every week."
     ],
     [
      "The pupils give the plants water, clean the garden and pick the vegetables when they are ready.",
      "Then Nina cooks the vegetables for lunch.",
      "“Now the children eat almost everything,” she says.",
      "“They want to taste the food because they grew it themselves.”"
     ],
     [
      "Last summer, the garden gave more vegetables than the school needed.",
      "The pupils decided to sell some of them to people in the town.",
      "They used the money to buy two apple trees.",
      "Next year, Nina hopes to teach the pupils how to make apple cake."
     ]
    ],
    "gloss": [
     [
      "plates",
      "צלחות"
     ],
     [
      "bin",
      "פח אשפה"
     ],
     [
      "empty",
      "ריק"
     ],
     [
      "land",
      "אדמה, קרקע"
     ],
     [
      "principal",
      "מנהל בית הספר"
     ],
     [
      "agreed",
      "הסכים"
     ],
     [
      "plant",
      "לשתול"
     ],
     [
      "pick",
      "לקטוף"
     ],
     [
      "grew",
      "גידלו"
     ],
     [
      "needed",
      "היה צריך"
     ]
    ],
    "qs": [
     {
      "t": "mc",
      "p": 7,
      "w": 1,
      "q": "What do we learn about Nina from paragraph I?",
      "o": [
       "Why she became a cook.",
       "What problem she saw at her school.",
       "Which vegetables she likes to eat."
      ],
      "a": [
       1
      ],
      "tr": [
       "N",
       "",
       "T"
      ],
      "ev": [
       1
      ],
      "why": "הפסקה מספרת על בעיה: התלמידים לא אכלו את הירקות, והאוכל נזרק לפח.",
      "he": "מה לומדים על Nina מפסקה I?"
     },
     {
      "t": "open2",
      "p": 12,
      "w": 2,
      "q": "What did Nina do before the pupils started to plant?",
      "ins": "GIVE TWO ANSWERS.",
      "leads": [
       "She",
       "She"
      ],
      "ans": [
       "asked the principal if she could use the land.",
       "invited pupils to help her."
      ],
      "ok": [
       [
        [
         [
          "ask|asked|principal"
         ]
        ]
       ],
       [
        [
         [
          "invite|invited|pupils|students|children|help"
         ]
        ]
       ]
      ],
      "ev": [
       1,
       2
      ],
      "why": "מחפשים מה Nina עשתה, אחד אחרי השני: שאלה את המנהל, ואז הזמינה תלמידים.",
      "he": "מה עשתה Nina לפני שהתלמידים התחילו לשתול?"
     },
     {
      "t": "mc",
      "p": 7,
      "w": 2,
      "q": "What do we learn about the garden from paragraph II?",
      "o": [
       "It is smaller than it was in the past.",
       "More pupils work there today than on the first day.",
       "The principal works there every week."
      ],
      "a": [
       1
      ],
      "tr": [
       "N",
       "",
       "T"
      ],
      "ev": [
       3,
       4
      ],
      "why": "ביום הראשון באו 4 תלמידים. היום עובדים שם יותר מ־50.",
      "he": "מה לומדים על הגינה מפסקה II?"
     },
     {
      "t": "open",
      "p": 7,
      "w": 3,
      "q": "What does Nina do with the vegetables?",
      "ins": "ANSWER THE QUESTION.",
      "leads": [
       "She"
      ],
      "ans": "cooks them for lunch.",
      "ok": [
       [
        [
         "cook|cooks|cooking"
        ],
        [
         "lunch"
        ]
       ]
      ],
      "ev": [
       1
      ],
      "why": "המשפט מתחיל במילה Then ומספר מה Nina עושה אחרי שקוטפים.",
      "he": "מה Nina עושה עם הירקות?"
     },
     {
      "t": "open",
      "p": 6,
      "w": 3,
      "q": "Why do the children want to taste the food?",
      "ins": "COMPLETE THE ANSWER.",
      "leads": [
       "Because"
      ],
      "ans": "they grew it themselves.",
      "ok": [
       [
        [
         "grew|grow|grown"
        ]
       ]
      ],
      "ev": [
       3
      ],
      "why": "המילה because בטקסט מראה את הסיבה.",
      "he": "למה הילדים רוצים לטעום את האוכל?"
     },
     {
      "t": "mc",
      "p": 7,
      "w": 4,
      "q": "What did the pupils do with the money?",
      "o": [
       "They bought two trees.",
       "They made an apple cake.",
       "They gave it to people in the town."
      ],
      "a": [
       0
      ],
      "tr": [
       "",
       "T",
       "T"
      ],
      "ev": [
       2
      ],
      "why": "The money ואז buy two apple trees. העוגה היא תוכנית לשנה הבאה.",
      "he": "מה עשו התלמידים עם הכסף?"
     }
    ]
   },
   {
    "title": "A Small Robot Brings Lunch",
    "paras": [
     [
      "Students at a college in the north of England have a new way to get their lunch.",
      "They order food on their phones, and a small robot brings it to them.",
      "The robot looks like a white box on six wheels.",
      "It moves at the speed of a person walking."
     ],
     [
      "Each robot has cameras, so it can see people, cars and dogs.",
      "When something is in its way, the robot stops and waits.",
      "It can also cross the road by itself.",
      "When it arrives, the student gets a message with a number.",
      "Only this number can open the box, so nobody else can take the food."
     ],
     [
      "Not everyone was happy at first.",
      "Some people were afraid that the robots would hit small children.",
      "Others thought that workers would lose their jobs.",
      "But Adam Reed, who manages the college restaurant, says that these things did not happen.",
      "“We now have more orders than before, so I needed to find two new workers for the kitchen,” he explains."
     ],
     [
      "The robots still have some problems.",
      "They cannot climb stairs, and they sometimes get stuck in deep snow.",
      "When this happens, students often stop to help them.",
      "“People talk to the robots and even say thank you,” says Reed.",
      "“One student gave our robot a hat for the winter!”"
     ]
    ],
    "gloss": [
     [
      "order",
      "להזמין"
     ],
     [
      "wheels",
      "גלגלים"
     ],
     [
      "in its way",
      "בדרך שלו, חוסם אותו"
     ],
     [
      "cross the road",
      "לחצות את הכביש"
     ],
     [
      "message",
      "הודעה"
     ],
     [
      "were afraid",
      "פחדו"
     ],
     [
      "lose",
      "לאבד"
     ],
     [
      "manages",
      "מנהל"
     ],
     [
      "climb stairs",
      "לעלות במדרגות"
     ],
     [
      "get stuck",
      "נתקעים"
     ],
     [
      "deep",
      "עמוק"
     ]
    ],
    "qs": [
     {
      "t": "mc",
      "p": 7,
      "w": 1,
      "q": "What do we learn about the robot from paragraph I?",
      "o": [
       "How much it costs.",
       "What it looks like.",
       "Who built it."
      ],
      "a": [
       1
      ],
      "tr": [
       "N",
       "",
       "N"
      ],
      "ev": [
       2
      ],
      "why": "looks like: קופסה לבנה על שישה גלגלים. המחיר והבונה לא מופיעים בפסקה.",
      "he": "מה לומדים על הרובוט מפסקה I?"
     },
     {
      "t": "mc",
      "p": 7,
      "w": 2,
      "q": "What does the robot do when there is a dog in front of it?",
      "o": [
       "It goes back to the restaurant.",
       "It stops and waits.",
       "It sends a message."
      ],
      "a": [
       1
      ],
      "tr": [
       "N",
       "",
       "T"
      ],
      "ev": [
       1
      ],
      "why": "a dog in front of it זה כמו something is in its way.",
      "he": "מה עושה הרובוט כשיש כלב לפניו?"
     },
     {
      "t": "open",
      "p": 6,
      "w": 2,
      "q": "What does the student need in order to open the box?",
      "ins": "ANSWER THE QUESTION.",
      "leads": [
       "A message with"
      ],
      "ans": "a number.",
      "ok": [
       [
        [
         "number"
        ]
       ]
      ],
      "ev": [
       4
      ],
      "why": "מחפשים את המילים open the box. באותו משפט כתוב מה פותח אותה.",
      "he": "מה הסטודנט צריך כדי לפתוח את הקופסה?"
     },
     {
      "t": "open",
      "p": 6,
      "w": 3,
      "q": "What were some people afraid of? Give ONE answer.",
      "ins": "COMPLETE THE ANSWER.",
      "leads": [
       "They were afraid that"
      ],
      "ans": "the robots would hit small children. / workers would lose their jobs.",
      "ok": [
       [
        [
         "hit|hurt"
        ],
        [
         "child|children|kids"
        ]
       ],
       [
        [
         "lose|lost"
        ],
        [
         "job|jobs|work"
        ]
       ]
      ],
      "ev": [
       1,
       2
      ],
      "why": "יש שתי תשובות אפשריות. מספיק לכתוב אחת.",
      "he": "ממה חלק מהאנשים פחדו? כתבו תשובה אחת."
     },
     {
      "t": "mc",
      "p": 7,
      "w": 3,
      "q": "What do we learn about Adam Reed?",
      "o": [
       "He lost his job.",
       "He manages the college restaurant.",
       "He builds robots."
      ],
      "a": [
       1
      ],
      "tr": [
       "T",
       "",
       "N"
      ],
      "ev": [
       3
      ],
      "why": "אחרי השם שלו כתוב who manages the college restaurant.",
      "he": "מה לומדים על Adam Reed?"
     },
     {
      "t": "open",
      "p": 7,
      "w": 3,
      "q": "Why did Adam Reed need two new workers?",
      "ins": "COMPLETE THE ANSWER.",
      "leads": [
       "Because"
      ],
      "ans": "there are more orders than before.",
      "ok": [
       [
        [
         "order|orders"
        ]
       ]
      ],
      "ev": [
       4
      ],
      "why": "המילה so מחברת בין הסיבה (יותר הזמנות) לתוצאה (עובדים חדשים).",
      "he": "למה Adam Reed היה צריך שני עובדים חדשים?"
     },
     {
      "t": "open",
      "p": 7,
      "w": 4,
      "q": "Give ONE problem that the robots still have.",
      "ins": "ANSWER THE QUESTION.",
      "leads": [
       "They"
      ],
      "ans": "cannot climb stairs. / get stuck in deep snow.",
      "ok": [
       [
        [
         "stair|stairs|climb"
        ]
       ],
       [
        [
         "snow|stuck"
        ]
       ]
      ],
      "ev": [
       1
      ],
      "why": "בפסקה יש שתי בעיות. מספיק לכתוב אחת.",
      "he": "כתבו בעיה אחת שעדיין יש לרובוטים."
     },
     {
      "t": "open",
      "p": 7,
      "w": 4,
      "q": "What did one student give the robot?",
      "ins": "ANSWER THE QUESTION.",
      "leads": [
       ""
      ],
      "ans": "A hat.",
      "ok": [
       [
        [
         "hat"
        ]
       ]
      ],
      "ev": [
       4
      ],
      "why": "gave בטקסט הוא העבר של give בשאלה.",
      "he": "מה נתן סטודנט אחד לרובוט?"
     }
    ]
   }
  ]
 },
 {
  "id": "a2",
  "paper": "A",
  "n": 2,
  "parts": [
   {
    "title": "A Bus That Became a Home",
    "paras": [
     [
      "Two years ago, Daniel Costa bought an old city bus in Portugal.",
      "His friends thought he was joking.",
      "But Daniel had a plan.",
      "Houses in his city were very expensive, and he did not have enough money to buy one.",
      "He decided to turn the bus into his home."
     ],
     [
      "The work took eight months.",
      "First, Daniel took out most of the seats.",
      "He kept only two of them because he wanted to remember that it was a real bus.",
      "Then he built a small kitchen, a bed and a shower.",
      "His uncle, who is an electrician, helped him with the lights.",
      "Daniel learned everything else from videos on the internet."
     ],
     [
      "Today, Daniel lives on the bus with his dog, Pipo.",
      "He parks it near the beach in the summer and near the forest in the winter.",
      "“Every month I have a different view from my window,” he says.",
      "“But I also have to be careful with water.",
      "The tank is small, so I can only take very short showers.”"
     ],
     [
      "Many people stop to ask Daniel about his unusual home.",
      "Last month, he started to give tours of the bus on weekends.",
      "The tours are free, but visitors can bring some food for Pipo.",
      "“I want to show people that you do not need a big house to be happy,” he says."
     ]
    ],
    "gloss": [
     [
      "joking",
      "מתלוצץ"
     ],
     [
      "expensive",
      "יקר"
     ],
     [
      "turn the bus into",
      "להפוך את האוטובוס ל..."
     ],
     [
      "seats",
      "מושבים"
     ],
     [
      "kept",
      "השאיר"
     ],
     [
      "electrician",
      "חשמלאי"
     ],
     [
      "forest",
      "יער"
     ],
     [
      "view",
      "נוף"
     ],
     [
      "tank",
      "מכל מים"
     ],
     [
      "unusual",
      "לא רגיל"
     ],
     [
      "tours",
      "סיורים"
     ]
    ],
    "qs": [
     {
      "t": "mc",
      "p": 7,
      "w": 1,
      "q": "Why did Daniel buy the bus?",
      "o": [
       "He wanted to travel with his friends.",
       "He could not pay for a house.",
       "He wanted to work as a bus driver."
      ],
      "a": [
       1
      ],
      "tr": [
       "T",
       "",
       "N"
      ],
      "ev": [
       3
      ],
      "why": "לא היה לו מספיק כסף לבית, אז הוא הפך את האוטובוס לבית.",
      "he": "למה Daniel קנה את האוטובוס?"
     },
     {
      "t": "open",
      "p": 6,
      "w": 2,
      "q": "How long did the work take?",
      "ins": "ANSWER THE QUESTION.",
      "leads": [
       ""
      ],
      "ans": "Eight months.",
      "ok": [
       [
        [
         "eight|8"
        ],
        [
         "month|months"
        ]
       ]
      ],
      "ev": [
       0
      ],
      "why": "How long שואל על זמן. מחפשים מספר ומילת זמן.",
      "he": "כמה זמן נמשכה העבודה?"
     },
     {
      "t": "mc",
      "p": 7,
      "w": 2,
      "q": "Why did Daniel keep two of the seats?",
      "o": [
       "He needed a place for guests.",
       "He wanted to remember that it was a real bus.",
       "He could not take them out."
      ],
      "a": [
       1
      ],
      "tr": [
       "N",
       "",
       "O"
      ],
      "ev": [
       2
      ],
      "why": "המילה because נותנת את הסיבה.",
      "he": "למה Daniel השאיר שניים מהמושבים?"
     },
     {
      "t": "mc",
      "p": 7,
      "w": 2,
      "q": "What do we learn about Daniel’s uncle?",
      "o": [
       "He helped with the lights.",
       "He made videos for the internet.",
       "He lives on the bus."
      ],
      "a": [
       0
      ],
      "tr": [
       "",
       "T",
       "N"
      ],
      "ev": [
       4
      ],
      "why": "הדוד חשמלאי ועזר עם האורות. את הסרטונים Daniel ראה, הדוד לא עשה אותם.",
      "he": "מה לומדים על הדוד של Daniel?"
     },
     {
      "t": "open",
      "p": 6,
      "w": 3,
      "q": "Where does Daniel park the bus in the winter?",
      "ins": "ANSWER THE QUESTION.",
      "leads": [
       ""
      ],
      "ans": "Near the forest.",
      "ok": [
       [
        [
         "forest"
        ]
       ]
      ],
      "ev": [
       1
      ],
      "why": "יש במשפט שני מקומות: beach בקיץ, forest בחורף. קוראים עד הסוף.",
      "he": "איפה Daniel מחנה את האוטובוס בחורף?"
     },
     {
      "t": "open",
      "p": 7,
      "w": 3,
      "q": "Why does Daniel take very short showers?",
      "ins": "COMPLETE THE ANSWER.",
      "leads": [
       "Because"
      ],
      "ans": "the water tank is small.",
      "ok": [
       [
        [
         "tank|water"
        ],
        [
         "small|little|enough|much|careful"
        ]
       ]
      ],
      "ev": [
       4
      ],
      "why": "המילה so מחברת: המכל קטן, ולכן המקלחת קצרה.",
      "he": "למה Daniel מתקלח מהר מאוד?"
     },
     {
      "t": "open",
      "p": 7,
      "w": 4,
      "q": "What can visitors bring when they come for a tour?",
      "ins": "ANSWER THE QUESTION.",
      "leads": [
       ""
      ],
      "ans": "Food for Pipo (the dog).",
      "ok": [
       [
        [
         "food"
        ]
       ]
      ],
      "ev": [
       2
      ],
      "why": "מחפשים את visitors ואת bring באותו משפט.",
      "he": "מה המבקרים יכולים להביא כשהם באים לסיור?"
     }
    ]
   },
   {
    "title": "The Power of a Short Nap",
    "paras": [
     [
      "Many people feel tired in the middle of the day.",
      "Some drink coffee, and others eat something sweet.",
      "But sleep experts say there is a better way.",
      "A short sleep during the day, called a nap, can give you new energy."
     ],
     [
      "How long should a nap be?",
      "“Twenty minutes is enough,” says Dr. Rosa Klein, who studies sleep.",
      "“If you sleep for an hour or more, you may wake up feeling even more tired.”",
      "She also says that it is best to take a nap before three o’clock.",
      "People who sleep later in the day may not be able to fall asleep at night."
     ],
     [
      "Some companies now help their workers to rest.",
      "One company in Japan has a quiet room with six beds.",
      "Workers can use the room once a day, but they must leave their phones outside.",
      "The manager was surprised by the results.",
      "Workers who used the room made fewer mistakes in the afternoon."
     ],
     [
      "You do not need a special room to take a nap.",
      "Dr. Klein gives some simple advice.",
      "Find a quiet place, close the curtains and set an alarm clock.",
      "And do not worry if you do not fall asleep.",
      "“Just lying down with your eyes closed is good for your body,” she says."
     ]
    ],
    "gloss": [
     [
      "experts",
      "מומחים"
     ],
     [
      "nap",
      "תנומה, שינה קצרה"
     ],
     [
      "enough",
      "מספיק"
     ],
     [
      "wake up",
      "להתעורר"
     ],
     [
      "fall asleep",
      "להירדם"
     ],
     [
      "rest",
      "לנוח"
     ],
     [
      "fewer",
      "פחות"
     ],
     [
      "mistakes",
      "טעויות"
     ],
     [
      "advice",
      "עצה, עצות"
     ],
     [
      "curtains",
      "וילונות"
     ],
     [
      "alarm clock",
      "שעון מעורר"
     ]
    ],
    "qs": [
     {
      "t": "mc",
      "p": 7,
      "w": 1,
      "q": "What do we learn about naps from paragraph I?",
      "o": [
       "Who should not take them.",
       "How they can help us.",
       "Where people should take them."
      ],
      "a": [
       1
      ],
      "tr": [
       "N",
       "",
       "P"
      ],
      "ev": [
       3
      ],
      "why": "can give you new energy: כך התנומה עוזרת. המקום מופיע רק בפסקה IV.",
      "he": "מה לומדים על תנומות מפסקה I?"
     },
     {
      "t": "open",
      "p": 6,
      "w": 2,
      "q": "According to Dr. Klein, how long should a nap be?",
      "ins": "ANSWER THE QUESTION.",
      "leads": [
       ""
      ],
      "ans": "Twenty minutes.",
      "ok": [
       [
        [
         "twenty|20"
        ]
       ]
      ],
      "ev": [
       1
      ],
      "why": "השאלה הראשונה בפסקה היא אותה שאלה. התשובה מיד אחריה.",
      "he": "לפי Dr. Klein, כמה זמן צריכה להימשך תנומה?"
     },
     {
      "t": "open",
      "p": 6,
      "w": 2,
      "q": "What may happen if you sleep for an hour or more?",
      "ins": "COMPLETE THE ANSWER.",
      "leads": [
       "You may"
      ],
      "ans": "wake up feeling more tired.",
      "ok": [
       [
        [
         "tired"
        ]
       ]
      ],
      "ev": [
       2
      ],
      "why": "מחפשים את an hour or more. התשובה באותו משפט.",
      "he": "מה עלול לקרות אם ישנים שעה או יותר?"
     },
     {
      "t": "open",
      "p": 7,
      "w": 2,
      "q": "Why is it not good to take a nap late in the day?",
      "ins": "COMPLETE THE ANSWER.",
      "leads": [
       "Because you may not"
      ],
      "ans": "be able to fall asleep at night.",
      "ok": [
       [
        [
         "sleep|asleep"
        ],
        [
         "night"
        ]
       ]
      ],
      "ev": [
       4
      ],
      "why": "late in the day בשאלה הוא later in the day בטקסט.",
      "he": "למה לא טוב לנמנם מאוחר ביום?"
     },
     {
      "t": "mc",
      "p": 7,
      "w": 3,
      "q": "What do we learn about the quiet room in Japan?",
      "o": [
       "Workers can use it many times a day.",
       "Workers cannot bring their phones into it.",
       "It has twenty beds."
      ],
      "a": [
       1
      ],
      "tr": [
       "O",
       "",
       "O"
      ],
      "ev": [
       2
      ],
      "why": "must leave their phones outside פירושו שאסור להכניס טלפונים. מותר להשתמש בחדר רק once a day.",
      "he": "מה לומדים על החדר השקט ביפן?"
     },
     {
      "t": "open",
      "p": 6,
      "w": 3,
      "q": "How did the quiet room help the workers?",
      "ins": "COMPLETE THE ANSWER.",
      "leads": [
       "They made"
      ],
      "ans": "fewer mistakes.",
      "ok": [
       [
        [
         "mistake|mistakes|errors"
        ]
       ]
      ],
      "ev": [
       4
      ],
      "why": "התוצאה כתובה אחרי המשפט על results.",
      "he": "איך החדר השקט עזר לעובדים?"
     },
     {
      "t": "mc",
      "p": 7,
      "w": 4,
      "q": "What do we get from Dr. Klein in paragraph IV?",
      "o": [
       "Advice about how to take a nap.",
       "Reasons why people cannot sleep.",
       "Information about buying an alarm clock."
      ],
      "a": [
       0
      ],
      "tr": [
       "",
       "N",
       "T"
      ],
      "ev": [
       1
      ],
      "why": "המילה advice מופיעה בפסקה, ואחריה רשימה של מה לעשות.",
      "he": "מה אנחנו מקבלים מ־Dr. Klein בפסקה IV?"
     },
     {
      "t": "mc",
      "p": 7,
      "w": 4,
      "q": "According to Dr. Klein, what should you do if you do not fall asleep?",
      "o": [
       "Get up and go back to work.",
       "Keep lying down with your eyes closed.",
       "Open the curtains."
      ],
      "a": [
       1
      ],
      "tr": [
       "N",
       "",
       "O"
      ],
      "ev": [
       4
      ],
      "why": "גם בלי להירדם, לשכב בעיניים עצומות טוב לגוף.",
      "he": "לפי Dr. Klein, מה כדאי לעשות אם לא נרדמים?"
     }
    ]
   }
  ]
 },
 {
  "id": "c1",
  "paper": "C",
  "n": 1,
  "parts": [
   {
    "title": "Night Workers on the Farm",
    "paras": [
     [
      "Yael Barkan has a farm in the north of Israel, where she grows wheat and vegetables.",
      "A few years ago, she had a serious problem.",
      "Thousands of mice were living in her fields and eating her plants.",
      "“One morning, I walked through the field and saw that almost a third of my carrots were gone,” she says.",
      "“I knew that if I did nothing, I would lose the farm.”"
     ],
     [
      "At first, Barkan used poison to kill the mice.",
      "It worked for a short time, but then the mice came back.",
      "The poison also cost a lot of money, and it was dangerous for other animals.",
      "“I found two dead birds near my house,” she remembers.",
      "“That was the day I stopped.”",
      "A neighbor told her about another solution: barn owls.",
      "These birds have white faces.",
      "They sleep during the day and hunt at night, and their favorite food is mice."
     ],
     [
      "Barkan put ten wooden boxes on tall poles around her fields.",
      "She hoped that owls would find them and make their homes there.",
      "For several months, all the boxes stayed empty.",
      "Then, one spring evening, she heard strange sounds from one of them.",
      "A pair of owls had moved in, and soon they had five hungry babies.",
      "One family of owls can eat thousands of mice in a year, so the results were quick.",
      "By the end of the summer, there was much less damage to the plants."
     ],
     [
      "Today, owls live in eight of Barkan’s boxes, and she no longer buys poison.",
      "Other farmers in the area have put up boxes too.",
      "Barkan also invites school groups to visit the farm in the evening.",
      "The children sit quietly in the dark and watch the owls bring food to their babies.",
      "“Some children are afraid of owls because of stories and movies,” she says.",
      "“After one evening here, they want to know when they can come back.”"
     ]
    ],
    "gloss": [
     [
      "wheat",
      "חיטה"
     ],
     [
      "serious",
      "רציני, חמור"
     ],
     [
      "mice",
      "עכברים"
     ],
     [
      "fields",
      "שדות"
     ],
     [
      "a third",
      "שליש"
     ],
     [
      "poison",
      "רעל"
     ],
     [
      "dangerous",
      "מסוכן"
     ],
     [
      "solution",
      "פתרון"
     ],
     [
      "barn owls",
      "תנשמות (עופות לילה)"
     ],
     [
      "hunt",
      "לצוד"
     ],
     [
      "poles",
      "עמודים"
     ],
     [
      "stayed empty",
      "נשארו ריקות"
     ],
     [
      "moved in",
      "נכנסו לגור"
     ],
     [
      "damage",
      "נזק"
     ],
     [
      "no longer",
      "כבר לא"
     ]
    ],
    "qs": [
     {
      "t": "mc",
      "p": 8,
      "w": 1,
      "q": "What do we learn from paragraph I?",
      "o": [
       "How Barkan became a farmer.",
       "Why Barkan was worried about her farm.",
       "Where the mice came from.",
       "How Barkan sells her vegetables."
      ],
      "a": [
       1
      ],
      "tr": [
       "N",
       "",
       "N",
       "T"
      ],
      "ev": [
       2,
       4
      ],
      "why": "הפסקה מספרת על הבעיה: העכברים אכלו את הצמחים, והיא פחדה לאבד את החווה.",
      "he": "מה לומדים מפסקה I?"
     },
     {
      "t": "two",
      "p": 16,
      "w": 2,
      "q": "What do we learn about the poison from paragraph II? Tick TWO correct answers.",
      "o": [
       "It was expensive.",
       "It got rid of the mice forever.",
       "It was dangerous for birds.",
       "Barkan’s neighbor made it.",
       "Barkan still used it after she found the birds.",
       "It was difficult to find in stores."
      ],
      "a": [
       0,
       2
      ],
      "tr": [
       "",
       "O",
       "",
       "T",
       "O",
       "N"
      ],
      "ev": [
       2,
       3
      ],
      "why": "cost a lot of money = expensive. שתי הציפורים המתות מראות שהרעל מסוכן לציפורים.",
      "he": "מה לומדים על הרעל מפסקה II? סמנו שתי תשובות."
     },
     {
      "t": "open",
      "p": 8,
      "w": 2,
      "q": "What do barn owls do at night?",
      "ins": "COMPLETE THE ANSWER.",
      "leads": [
       "They"
      ],
      "ans": "hunt (mice).",
      "ok": [
       [
        [
         "hunt|hunting|mice|eat"
        ]
       ]
      ],
      "ev": [
       7
      ],
      "why": "במשפט יש יום ולילה. לוקחים רק את החלק של at night.",
      "he": "מה עושות תנשמות בלילה?"
     },
     {
      "t": "open",
      "p": 8,
      "w": 3,
      "q": "Why did Barkan put boxes around her fields?",
      "ins": "COMPLETE THE ANSWER.",
      "leads": [
       "Because she hoped that"
      ],
      "ans": "owls would find them and make their homes there.",
      "ok": [
       [
        [
         "owl|owls|birds|they"
        ],
        [
         "find|home|homes|live|nest|move|come"
        ]
       ]
      ],
      "ev": [
       1
      ],
      "why": "ההתחלה She hoped that מופיעה גם בטקסט. ממשיכים משם.",
      "he": "למה Barkan שמה תיבות סביב השדות שלה?"
     },
     {
      "t": "mc",
      "p": 8,
      "w": 3,
      "q": "What do we learn about the boxes from paragraph III?",
      "o": [
       "They were too small for the owls.",
       "No owls lived in them at first.",
       "Barkan put them inside her house.",
       "The mice made their homes in them."
      ],
      "a": [
       1
      ],
      "tr": [
       "N",
       "",
       "O",
       "T"
      ],
      "ev": [
       2
      ],
      "why": "stayed empty פירושו שהתיבות נשארו ריקות, כלומר אף תנשמת לא גרה שם בהתחלה.",
      "he": "מה לומדים על התיבות מפסקה III?"
     },
     {
      "t": "open",
      "p": 8,
      "w": 3,
      "q": "What was the result by the end of the summer?",
      "ins": "COMPLETE THE SENTENCE.",
      "leads": [
       "There was"
      ],
      "ans": "much less damage to the plants.",
      "ok": [
       [
        [
         "damage"
        ]
       ]
      ],
      "ev": [
       6
      ],
      "why": "מחפשים את By the end of the summer. התשובה בהמשך המשפט.",
      "he": "מה הייתה התוצאה בסוף הקיץ?"
     },
     {
      "t": "open2",
      "p": 14,
      "w": 4,
      "q": "What do the children do when they visit the farm?",
      "ins": "GIVE TWO ANSWERS.",
      "leads": [
       "They",
       "They"
      ],
      "ans": [
       "sit quietly in the dark.",
       "watch the owls bring food to their babies."
      ],
      "ok": [
       [
        [
         [
          "sit|quiet|quietly|dark"
         ]
        ]
       ],
       [
        [
         [
          "watch|see|look|looking|owl|owls"
         ]
        ]
       ]
      ],
      "ev": [
       3
      ],
      "why": "במשפט אחד יש שתי פעולות עם המילה and ביניהן.",
      "he": "מה הילדים עושים כשהם מבקרים בחווה?"
     }
    ]
   }
  ],
  "writing": {
   "min": 70,
   "max": 90,
   "pts": 30,
   "topic": "Some people think that the school day should begin later in the morning. What do you think? Give reasons to explain your opinion.",
   "yes": [
    "Teenagers go to bed late and feel tired.",
    "Pupils learn better when they are awake.",
    "There is time to eat breakfast."
   ],
   "no": [
    "The school day will finish later.",
    "There is less time for hobbies or work.",
    "Parents leave home early."
   ],
   "model": "In my opinion, the school day should begin later in the morning. First of all, many teenagers go to bed late and feel tired in the first lesson. For example, I often cannot concentrate before nine o’clock. In addition, pupils will have time to eat breakfast at home, so they will feel better. However, some people say that we will finish later. This is true, but it is better to learn when we are awake. In conclusion, school should start at nine."
  }
 },
 {
  "id": "c2",
  "paper": "C",
  "n": 2,
  "parts": [
   {
    "title": "Learning to Swim at Seventy",
    "paras": [
     [
      "When Martin Hale was seven years old, he fell off a boat into a lake.",
      "His father pulled him out quickly, but Martin never forgot that day.",
      "For more than sixty years, he did not go near deep water.",
      "He sat on the beach in his clothes while his wife and children swam in the sea.",
      "“I told everyone that I didn’t like getting wet,” he says.",
      "“The truth is that I was afraid.”"
     ],
     [
      "Everything changed when Hale’s granddaughter, Ruby, started to take swimming lessons.",
      "One day she asked him to come into the pool with her.",
      "When he said no, Ruby told him that she had been afraid too, but her teacher had helped her.",
      "“She was five years old, and she was braver than me,” says Hale.",
      "The next morning, he called the pool and asked if there were lessons for adults."
     ],
     [
      "Hale was surprised to find eleven other people in his group.",
      "Some had never learned to swim because there was no pool in their town.",
      "Others, like him, had had a bad experience in the water.",
      "The teacher, Grace Obi, did not ask them to swim at the first lesson.",
      "They only sat on the side of the pool and put their feet in the water.",
      "“Adults learn more slowly than children because they think about everything that can go wrong,” explains Obi.",
      "“So we take small steps, and nobody laughs at anyone.”"
     ],
     [
      "After ten months of lessons, Hale swam across the pool for the first time.",
      "Ruby was waiting for him on the other side.",
      "He now swims three times a week and says that he sleeps better and feels stronger.",
      "He has also started to help Obi with new groups.",
      "He stands in the water next to people who are afraid and talks to them.",
      "“I tell them about the boat,” he says.",
      "“Then I tell them about Ruby.”"
     ]
    ],
    "gloss": [
     [
      "fell off",
      "נפל מ..."
     ],
     [
      "lake",
      "אגם"
     ],
     [
      "pulled him out",
      "משך אותו החוצה"
     ],
     [
      "deep",
      "עמוק"
     ],
     [
      "truth",
      "אמת"
     ],
     [
      "granddaughter",
      "נכדה"
     ],
     [
      "braver",
      "אמיצה יותר"
     ],
     [
      "adults",
      "מבוגרים"
     ],
     [
      "experience",
      "חוויה, ניסיון"
     ],
     [
      "side",
      "צד, שפת הבריכה"
     ],
     [
      "go wrong",
      "להשתבש"
     ],
     [
      "steps",
      "צעדים"
     ],
     [
      "across",
      "מצד לצד"
     ]
    ],
    "qs": [
     {
      "t": "mc",
      "p": 8,
      "w": 1,
      "q": "What do we learn about Martin Hale from paragraph I?",
      "o": [
       "How he learned to swim.",
       "Why he was afraid of water.",
       "Where he works.",
       "When he bought a boat."
      ],
      "a": [
       1
      ],
      "tr": [
       "P",
       "",
       "N",
       "T"
      ],
      "ev": [
       0,
       5
      ],
      "why": "הוא נפל לאגם כשהיה בן שבע, ומאז פחד. איך הוא למד לשחות כתוב רק בפסקאות אחרות.",
      "he": "מה לומדים על Martin Hale מפסקה I?"
     },
     {
      "t": "open",
      "p": 8,
      "w": 1,
      "q": "What did Hale do when his family swam in the sea?",
      "ins": "COMPLETE THE ANSWER.",
      "leads": [
       "He"
      ],
      "ans": "sat on the beach (in his clothes).",
      "ok": [
       [
        [
         "sat|sit|sits"
        ],
        [
         "beach"
        ]
       ]
      ],
      "ev": [
       3
      ],
      "why": "המילה while מחברת בין שני דברים שקרו באותו זמן.",
      "he": "מה עשה Hale כשהמשפחה שלו שחתה בים?"
     },
     {
      "t": "mc",
      "p": 8,
      "w": 2,
      "q": "What do we learn about Ruby from paragraph II?",
      "o": [
       "She did not like her teacher.",
       "She gave Hale swimming lessons.",
       "She was afraid of swimming in the past.",
       "She called the pool for Hale."
      ],
      "a": [
       2
      ],
      "tr": [
       "O",
       "T",
       "",
       "T"
      ],
      "ev": [
       2
      ],
      "why": "she had been afraid too: גם היא פחדה פעם. לבריכה התקשר Hale, לא Ruby.",
      "he": "מה לומדים על Ruby מפסקה II?"
     },
     {
      "t": "two",
      "p": 16,
      "w": 3,
      "q": "What do we learn about the people in Hale’s group? Tick TWO correct answers.",
      "o": [
       "All of them had had a bad experience in the water.",
       "Some of them came from towns without a pool.",
       "They swam at the first lesson.",
       "They were Hale’s old friends.",
       "They did not laugh at one another.",
       "They learned faster than children."
      ],
      "a": [
       1,
       4
      ],
      "tr": [
       "O",
       "",
       "O",
       "N",
       "",
       "O"
      ],
      "ev": [
       1,
       6
      ],
      "why": "no pool in their town = towns without a pool. בטקסט כתוב Others ולא All, לכן התשובה הראשונה לא נכונה.",
      "he": "מה לומדים על האנשים בקבוצה של Hale? סמנו שתי תשובות."
     },
     {
      "t": "open",
      "p": 8,
      "w": 3,
      "q": "According to Obi, why do adults learn more slowly than children?",
      "ins": "COMPLETE THE ANSWER.",
      "leads": [
       "Because they"
      ],
      "ans": "think about everything that can go wrong.",
      "ok": [
       [
        [
         "think|worry"
        ],
        [
         "wrong|everything|happen|bad"
        ]
       ]
      ],
      "ev": [
       5
      ],
      "why": "המילה because באמצע המשפט מראה איפה מתחילה התשובה.",
      "he": "לפי Obi, למה מבוגרים לומדים לאט יותר מילדים?"
     },
     {
      "t": "open",
      "p": 8,
      "w": 4,
      "q": "What did Hale do for the first time after ten months of lessons?",
      "ins": "COMPLETE THE ANSWER.",
      "leads": [
       "He"
      ],
      "ans": "swam across the pool.",
      "ok": [
       [
        [
         "swam|swim|swum"
        ],
        [
         "pool|across"
        ]
       ]
      ],
      "ev": [
       0
      ],
      "why": "מחפשים את ten months ואת for the first time.",
      "he": "מה עשה Hale בפעם הראשונה אחרי עשרה חודשי שיעורים?"
     },
     {
      "t": "open2",
      "p": 14,
      "w": 4,
      "q": "What does Hale say about himself now that he swims three times a week?",
      "ins": "GIVE TWO ANSWERS.",
      "leads": [
       "He",
       "He"
      ],
      "ans": [
       "sleeps better.",
       "feels stronger."
      ],
      "ok": [
       [
        [
         [
          "sleep|sleeps|sleeping"
         ]
        ]
       ],
       [
        [
         [
          "strong|stronger"
         ]
        ]
       ]
      ],
      "ev": [
       2
      ],
      "why": "המילים better ו־stronger מראות מה השתפר.",
      "he": "מה Hale אומר על עצמו עכשיו, כשהוא שוחה שלוש פעמים בשבוע?"
     }
    ]
   }
  ],
  "writing": {
   "min": 70,
   "max": 90,
   "pts": 30,
   "topic": "At what age should children be allowed to have their own cellphone? Give reasons to explain your opinion.",
   "yes": [
    "They can call their parents.",
    "They go to school alone.",
    "They are old enough to follow rules."
   ],
   "no": [
    "Young children should play outside.",
    "Phones cost a lot of money.",
    "Children spend too much time on screens."
   ],
   "model": "In my opinion, children should get their own cellphone at the age of eleven. First of all, at this age many children go to school alone. With a phone, they can call their parents if they have a problem. In addition, they are old enough to follow rules. For example, my brother does not use his phone at dinner. However, some people say that younger children need phones too. I think they need to play outside more. In conclusion, eleven is the right age.",
   "sides": [
    "Reasons to have one",
    "Reasons to wait"
   ]
  }
 },
 {
  "id": "e1",
  "paper": "E",
  "n": 1,
  "parts": [
   {
    "title": "Dinner in the Dark",
    "paras": [
     [
      "“Please put your hands on my shoulders and walk slowly,” says the waiter.",
      "The guests at the Blackbird restaurant follow him through a heavy curtain into a completely dark room.",
      "They cannot see the tables, the food or even their own hands.",
      "The waiter, Leo Brandt, has no difficulty finding his way.",
      "He has been blind since birth, and he knows exactly where everything in this room is."
     ],
     [
      "Restaurants where people eat in the dark first opened in Europe in the late 1990s, and today they can be found in cities around the world.",
      "Their owners have two goals.",
      "One is to offer guests an unusual meal.",
      "The other is to provide jobs for blind people, who often find it hard to get work.",
      "“In most interviews, employers saw only what I could not do,” says Brandt.",
      "“Here, what I can do is the reason they need me.”"
     ],
     [
      "But why would anyone pay to eat food that they cannot see?",
      "According to psychologist Dr. Helen Marsh, sight strongly influences the way we experience a meal.",
      "We decide whether we like a dish before we have even tasted it.",
      "“When people cannot see, they pay more attention to smell, taste and touch,” she explains.",
      "“They also eat more slowly.”",
      "In one of her studies, people who ate in the dark were often unable to name the food on their plates.",
      "Some of them were sure that they were eating beef when it was actually fish."
     ],
     [
      "Not every guest enjoys the experience.",
      "A few people become nervous and ask to leave after several minutes.",
      "Others complain that the meal is expensive, or that they have spilled soup on their clothes.",
      "The restaurant takes these problems seriously.",
      "Guests can leave whenever they want, and before they enter, they are told where the glasses and plates will be.",
      "They also have to leave their phones and watches in a locker, since even a small light would spoil the effect."
     ],
     [
      "For many guests, however, the most important part of the evening is not the food.",
      "Sitting in the dark, strangers begin to talk to one another more openly, because nobody can judge how other people look.",
      "And for a short time, the roles change: the guests need help, and the blind waiters are the experts.",
      "“People come in feeling sorry for me,” says Brandt with a smile.",
      "“When they go home, they usually just say thank you.”"
     ]
    ],
    "gloss": [
     [
      "curtain",
      "וילון"
     ],
     [
      "blind",
      "עיוור"
     ],
     [
      "employers",
      "מעסיקים"
     ],
     [
      "sight",
      "ראייה"
     ],
     [
      "spilled",
      "שפכו"
     ],
     [
      "spoil",
      "לקלקל"
     ],
     [
      "strangers",
      "אנשים זרים"
     ]
    ],
    "qs": [
     {
      "t": "mc",
      "p": 8,
      "w": 1,
      "q": "What do we learn about Leo Brandt from paragraph I?",
      "o": [
       "How he became a waiter.",
       "Why it is easy for him to work in the dark room.",
       "What he thinks about the guests.",
       "How long he has worked at the restaurant."
      ],
      "a": [
       1
      ],
      "tr": [
       "N",
       "",
       "P",
       "N"
      ],
      "ev": [
       4
      ],
      "why": "הוא עיוור מלידה ויודע איפה כל דבר נמצא, ולכן קל לו לעבוד בחושך. מה הוא חושב על האורחים כתוב רק בפסקה V."
     },
     {
      "t": "open2",
      "p": 14,
      "w": 2,
      "q": "What are the TWO goals of the restaurant owners?",
      "ins": "COMPLETE THE ANSWER.",
      "leads": [
       "To",
       "To"
      ],
      "ans": [
       "offer guests an unusual meal.",
       "provide jobs for blind people."
      ],
      "ok": [
       [
        [
         [
          "unusual|meal|different|special"
         ]
        ]
       ],
       [
        [
         [
          "job|jobs|work|employ"
         ]
        ]
       ]
      ],
      "ev": [
       2,
       3
      ],
      "why": "two goals ואחריו One is ו־The other is. אלה שתי התשובות."
     },
     {
      "t": "mc",
      "p": 8,
      "w": 2,
      "q": "What do we learn from Brandt’s words in paragraph II?",
      "o": [
       "He has never been to a job interview.",
       "Employers did not notice his abilities.",
       "He did not want to work in a restaurant.",
       "Employers asked him to help other blind people."
      ],
      "a": [
       1
      ],
      "tr": [
       "O",
       "",
       "N",
       "T"
      ],
      "ev": [
       4
      ],
      "why": "saw only what I could not do: המעסיקים ראו רק את מה שהוא לא יכול לעשות, ולא את היכולות שלו (abilities)."
     },
     {
      "t": "open",
      "p": 8,
      "w": 3,
      "q": "What do people pay more attention to when they eat in the dark? Name all THREE.",
      "ins": "COMPLETE THE ANSWER.",
      "leads": [
       "They pay more attention to"
      ],
      "ans": "smell, taste and touch.",
      "ok": [
       [
        [
         "smell"
        ],
        [
         "taste"
        ],
        [
         "touch"
        ]
       ]
      ],
      "ev": [
       3
      ],
      "why": "ההתחלה pay more attention to מופיעה בטקסט. מעתיקים את ההמשך."
     },
     {
      "t": "mc",
      "p": 8,
      "w": 3,
      "q": "What do we learn from Dr. Marsh’s study?",
      "o": [
       "Most people prefer fish to beef.",
       "People who eat slowly enjoy their food more.",
       "It is hard to recognize food without seeing it.",
       "Many people would like to eat in the dark at home."
      ],
      "a": [
       2
      ],
      "tr": [
       "T",
       "T",
       "",
       "N"
      ],
      "ev": [
       5
      ],
      "why": "unable to name the food = hard to recognize food. הדגים והבשר הם רק דוגמה."
     },
     {
      "t": "open",
      "p": 8,
      "w": 4,
      "q": "Why do the guests have to leave their phones and watches in a locker?",
      "ins": "COMPLETE THE ANSWER.",
      "leads": [
       "Because even a small light would"
      ],
      "ans": "spoil the effect.",
      "ok": [
       [
        [
         "spoil|spoils|ruin|damage|destroy"
        ]
       ]
      ],
      "ev": [
       5
      ],
      "why": "since פירושו כאן כמו because, והוא מתחיל את הסיבה."
     },
     {
      "t": "mc",
      "p": 8,
      "w": 4,
      "q": "What are we told in paragraph IV?",
      "o": [
       "How the restaurant deals with difficulties.",
       "Why the meal costs so much.",
       "What guests enjoy most.",
       "How guests choose their food."
      ],
      "a": [
       0
      ],
      "tr": [
       "",
       "T",
       "P",
       "N"
      ],
      "ev": [
       3
      ],
      "why": "הפסקה מציגה בעיות, ואז מה המסעדה עושה. מה שהאורחים הכי אוהבים כתוב בפסקה V."
     },
     {
      "t": "open",
      "p": 8,
      "w": 5,
      "q": "Why do strangers talk to one another more openly in the dark?",
      "ins": "COMPLETE THE ANSWER.",
      "leads": [
       "Because nobody can"
      ],
      "ans": "judge how other people look.",
      "ok": [
       [
        [
         "judge|see"
        ],
        [
         "look|looks|people|others|them"
        ]
       ]
      ],
      "ev": [
       1
      ],
      "why": "because nobody can מופיע בטקסט מילה במילה. ממשיכים משם."
     }
    ]
   }
  ],
  "vocab": [
   {
    "t": "match",
    "p": 6,
    "items": [
     "emphasis",
     "consequence",
     "investment",
     "disaster",
     "critic",
     "feedback"
    ],
    "defs": [
     [
      "something that happens as a result of something else",
      2
     ],
     [
      "an event that causes great damage or suffering",
      4
     ],
     [
      "comments about how well someone has done something",
      6
     ]
    ],
    "he": [
     "הדגשה",
     "תוצאה",
     "השקעה",
     "אסון",
     "מבקר",
     "משוב"
    ]
   },
   {
    "t": "match",
    "p": 6,
    "items": [
     "to investigate",
     "to introduce",
     "to decrease",
     "to educate",
     "to cope",
     "to exist"
    ],
    "defs": [
     [
      "to become smaller or less",
      3
     ],
     [
      "to try to find out the facts about something",
      1
     ],
     [
      "to manage to deal with a difficult situation",
      5
     ]
    ],
    "he": [
     "לחקור",
     "להציג",
     "לרדת, לקטון",
     "לחנך",
     "להתמודד",
     "להתקיים"
    ]
   },
   {
    "t": "match",
    "p": 6,
    "items": [
     "initial",
     "delayed",
     "frequent",
     "fresh",
     "financial",
     "flexible"
    ],
    "defs": [
     [
      "connected with money",
      5
     ],
     [
      "happening often",
      3
     ],
     [
      "able to change easily when the situation changes",
      6
     ]
    ],
    "he": [
     "ראשוני",
     "מתעכב",
     "תכוף",
     "טרי",
     "כספי",
     "גמיש"
    ]
   },
   {
    "t": "match",
    "p": 6,
    "items": [
     "analysis",
     "doubt",
     "destruction",
     "discovery",
     "instruction",
     "disagreement"
    ],
    "defs": [
     [
      "a feeling of not being sure about something",
      2
     ],
     [
      "a situation in which people have different opinions",
      6
     ],
     [
      "something that is found or learned for the first time",
      4
     ]
    ],
    "he": [
     "ניתוח",
     "ספק",
     "הרס",
     "תגלית",
     "הוראה",
     "חוסר הסכמה"
    ]
   },
   {
    "t": "match",
    "p": 6,
    "items": [
     "be responsible for",
     "even if",
     "figure out",
     "among other things",
     "in the meantime",
     "focus on"
    ],
    "defs": [
     [
      "to think about something until you understand it",
      3
     ],
     [
      "during the time between two events",
      5
     ],
     [
      "to have the duty of taking care of something",
      1
     ]
    ],
    "he": [
     "להיות אחראי על",
     "אפילו אם",
     "להבין, לפענח",
     "בין היתר",
     "בינתיים",
     "להתמקד ב"
    ]
   }
  ]
 },
 {
  "id": "e2",
  "paper": "E",
  "n": 2,
  "parts": [
   {
    "title": "A Year Without New Clothes",
    "paras": [
     [
      "Last January, nineteen-year-old Maya Linden opened her closet and counted her clothes.",
      "She had 214 items, including six almost identical black sweaters.",
      "“I was shocked,” she says.",
      "“I realized that I had worn less than half of them.”",
      "That evening, she made a promise to herself: she would not buy any new clothes for a whole year."
     ],
     [
      "Linden is not the only one.",
      "In recent years, a growing number of young people have begun to question the way they shop.",
      "Clothes today are cheaper than ever, and new styles appear in stores almost every week.",
      "As a result, many people buy clothes that they wear only a few times and then throw away.",
      "Environmental experts warn that this has a high price.",
      "Producing a single cotton shirt requires thousands of liters of water, and old clothes fill enormous garbage dumps."
     ],
     [
      "During the first weeks, Linden found the challenge harder than she had expected.",
      "“I used to go shopping whenever I was bored or upset,” she admits.",
      "“I had to find something else to do.”",
      "She deleted the shopping apps from her phone and stopped following fashion stars on social media.",
      "She also learned to sew, so that she could repair clothes instead of replacing them.",
      "Her first attempt was a disaster, but after watching several online lessons, she managed to turn an old pair of jeans into a bag."
     ],
     [
      "In April, Linden invited friends to a “swap party.”",
      "Each person brought five items they no longer wore and went home with five different ones.",
      "The idea became so popular that the local community center now hosts a swap once a month.",
      "More than two hundred people attended the last one.",
      "Not everybody is pleased, however.",
      "Carl Jensen, who owns a clothing store in the area, says that because of the swaps, small businesses like his are suffering.",
      "“I understand their reasons,” he says.",
      "“But my workers also need to earn a living.”"
     ],
     [
      "The year is over now, and Linden is allowed to shop again.",
      "So far, she has bought only a pair of running shoes.",
      "She has also saved enough money for a trip to Italy with her sister.",
      "“I don’t tell people to stop buying clothes,” she says.",
      "“I just suggest that they wait a week before they pay.",
      "Most of the time, they discover that they don’t really want the item after all.”"
     ]
    ],
    "gloss": [
     [
      "closet",
      "ארון בגדים"
     ],
     [
      "cotton",
      "כותנה"
     ],
     [
      "garbage dumps",
      "אתרי אשפה"
     ],
     [
      "sew",
      "לתפור"
     ],
     [
      "attempt",
      "ניסיון"
     ],
     [
      "swap",
      "החלפה"
     ],
     [
      "earn a living",
      "להתפרנס"
     ]
    ],
    "qs": [
     {
      "t": "mc",
      "p": 8,
      "w": 1,
      "q": "What do we learn about Maya Linden from paragraph I?",
      "o": [
       "How much money she spent on clothes.",
       "Why she decided not to buy new clothes.",
       "Where she bought her black sweaters.",
       "What she did with the clothes she did not wear."
      ],
      "a": [
       1
      ],
      "tr": [
       "N",
       "",
       "T",
       "N"
      ],
      "ev": [
       3,
       4
      ],
      "why": "היא גילתה שלא לבשה אפילו חצי מהבגדים, ולכן החליטה לא לקנות חדשים."
     },
     {
      "t": "two",
      "p": 14,
      "w": 2,
      "q": "What do we learn about clothes today from paragraph II? Tick TWO correct answers.",
      "o": [
       "They are more expensive than in the past.",
       "New styles come to the stores very often.",
       "Most young people make their own clothes.",
       "Many people wear their clothes only a few times.",
       "Cotton shirts last longer than other shirts.",
       "Old clothes are usually sold again."
      ],
      "a": [
       1,
       3
      ],
      "tr": [
       "O",
       "",
       "N",
       "",
       "T",
       "N"
      ],
      "ev": [
       2,
       3
      ],
      "why": "almost every week = very often. התשובה השנייה כתובה כמעט מילה במילה."
     },
     {
      "t": "open",
      "p": 8,
      "w": 3,
      "q": "When did Linden go shopping in the past?",
      "ins": "COMPLETE THE ANSWER.",
      "leads": [
       "Whenever she was"
      ],
      "ans": "bored or upset.",
      "ok": [
       [
        [
         "bored|upset|sad"
        ]
       ]
      ],
      "ev": [
       1
      ],
      "why": "used to פירושו שזה היה בעבר. המילה whenever מופיעה גם בשאלה וגם בטקסט."
     },
     {
      "t": "open",
      "p": 8,
      "w": 3,
      "q": "Why did Linden learn to sew?",
      "ins": "COMPLETE THE ANSWER.",
      "leads": [
       "So that she could"
      ],
      "ans": "repair clothes (instead of replacing them).",
      "ok": [
       [
        [
         "repair|fix|repairing"
        ]
       ]
      ],
      "ev": [
       4
      ],
      "why": "so that מציג את המטרה. אחרי could בא פועל בצורת הבסיס."
     },
     {
      "t": "mc",
      "p": 8,
      "w": 3,
      "q": "What are we told about Linden in paragraph III?",
      "o": [
       "How she changed her habits.",
       "Why she likes fashion stars.",
       "How she became famous on social media.",
       "Why she started to sell bags."
      ],
      "a": [
       0
      ],
      "tr": [
       "",
       "T",
       "T",
       "T"
      ],
      "ev": [
       3
      ],
      "why": "היא מחקה אפליקציות, הפסיקה לעקוב ולמדה לתפור: אלה שינויים בהרגלים. בשאר התשובות יש מילים מהטקסט, אבל הרעיון לא כתוב."
     },
     {
      "t": "open",
      "p": 8,
      "w": 4,
      "q": "What happens at a swap party?",
      "ins": "COMPLETE THE SENTENCE.",
      "leads": [
       "Each person brings five items and"
      ],
      "ans": "takes home five different ones.",
      "ok": [
       [
        [
         "five|5|different|other|others|new"
        ]
       ]
      ],
      "ev": [
       1
      ],
      "why": "הטקסט בעבר (went home), וההתחלה כאן בהווה (brings), לכן כותבים goes home או takes."
     },
     {
      "t": "mc",
      "p": 8,
      "w": 4,
      "q": "What does Carl Jensen say about the swaps?",
      "o": [
       "He would like to host them in his store.",
       "He cannot understand why people like them.",
       "They are bad for small stores.",
       "They have helped him find new workers."
      ],
      "a": [
       2
      ],
      "tr": [
       "N",
       "O",
       "",
       "T"
      ],
      "ev": [
       5
      ],
      "why": "suffering פירושו סובלים. הוא דווקא אומר I understand their reasons."
     },
     {
      "t": "open",
      "p": 8,
      "w": 5,
      "q": "What does Linden suggest that people do before they pay?",
      "ins": "COMPLETE THE ANSWER.",
      "leads": [
       "They should"
      ],
      "ans": "wait a week.",
      "ok": [
       [
        [
         "wait|week"
        ]
       ]
      ],
      "ev": [
       4
      ],
      "why": "suggest ו־before they pay מופיעים באותו משפט."
     }
    ]
   }
  ],
  "vocab": [
   {
    "t": "match",
    "p": 6,
    "items": [
     "continent",
     "decade",
     "editor",
     "expense",
     "atmosphere",
     "exception"
    ],
    "defs": [
     [
      "a period of ten years",
      2
     ],
     [
      "the feeling or mood in a place",
      5
     ],
     [
      "money that you have to spend on something",
      4
     ]
    ],
    "he": [
     "יבשת",
     "עשור",
     "עורך",
     "הוצאה",
     "אווירה",
     "יוצא מן הכלל"
    ]
   },
   {
    "t": "match",
    "p": 6,
    "items": [
     "to interrupt",
     "to acquire",
     "to divide",
     "to impress",
     "to calculate",
     "to import"
    ],
    "defs": [
     [
      "to separate something into parts",
      3
     ],
     [
      "to find a number by using mathematics",
      5
     ],
     [
      "to stop someone while they are speaking",
      1
     ]
    ],
    "he": [
     "להפריע",
     "לרכוש",
     "לחלק",
     "להרשים",
     "לחשב",
     "לייבא"
    ]
   },
   {
    "t": "match",
    "p": 6,
    "items": [
     "domestic",
     "identical",
     "contemporary",
     "demanding",
     "genuine",
     "anxious"
    ],
    "defs": [
     [
      "worried and nervous",
      6
     ],
     [
      "exactly the same",
      2
     ],
     [
      "needing a lot of time and effort",
      4
     ]
    ],
    "he": [
     "מקומי, ביתי",
     "זהה",
     "עכשווי",
     "תובעני",
     "אמיתי",
     "חרד, מודאג"
    ]
   },
   {
    "t": "match",
    "p": 6,
    "items": [
     "journalist",
     "criterion",
     "agriculture",
     "infection",
     "generation",
     "judgment"
    ],
    "defs": [
     [
      "the work of growing food and keeping animals on farms",
      3
     ],
     [
      "a person who writes news stories",
      1
     ],
     [
      "all the people who are about the same age",
      5
     ]
    ],
    "he": [
     "עיתונאי",
     "קריטריון",
     "חקלאות",
     "זיהום",
     "דור",
     "שיפוט"
    ]
   },
   {
    "t": "match",
    "p": 6,
    "items": [
     "cut down on",
     "get rid of",
     "all of a sudden",
     "be in charge",
     "bring up",
     "either way"
    ],
    "defs": [
     [
      "quickly and without any warning",
      3
     ],
     [
      "to do or use less of something",
      1
     ],
     [
      "to take care of a child until he or she is an adult",
      5
     ]
    ],
    "he": [
     "לצמצם",
     "להיפטר מ",
     "בפתאומיות",
     "להיות אחראי",
     "לגדל (ילד)",
     "כך או כך"
    ]
   }
  ]
 },
 {
  "id": "g1",
  "paper": "G",
  "n": 1,
  "parts": [
   {
    "title": "Is Cash Disappearing?",
    "paras": [
     [
      "When the Olsson family opened their bakery in a small Swedish town in 1988, customers paid with coins and notes.",
      "Today, a sign on the door says “No cash, please.”",
      "The bakery is not unusual.",
      "In Sweden, only a small percentage of purchases in stores are now made with cash, and many young adults cannot remember the last time they used it.",
      "Sweden may be ahead of the rest of the world, but other countries are moving in the same direction."
     ],
     [
      "It is easy to see why.",
      "Paying with a card or a phone takes a few seconds, and nobody has to look for the right change.",
      "Business owners benefit as well.",
      "“We used to spend an hour every evening counting money and taking it to the bank,” says Karin Olsson, who now runs the bakery.",
      "“It was also frightening.",
      "We were robbed twice.",
      "Since we stopped accepting cash, I have slept much better.”",
      "Governments support the change too, because digital payments leave a record, which makes it harder for people to avoid paying taxes."
     ],
     [
      "Yet the disappearance of cash creates serious difficulties for certain groups.",
      "Many elderly people do not own a smartphone or do not feel confident using one.",
      "People with very low incomes may not have a bank account at all.",
      "For them, a store that refuses cash is a store they cannot enter.",
      "“We talk about progress, but we forget to ask who is being left behind,” says social worker Erik Lund, who helps pensioners in Stockholm pay their bills."
     ],
     [
      "There is also the question of how we spend.",
      "Researchers have found that people tend to spend more when they pay by card than when they pay with cash.",
      "Handing over a note feels like losing something, while touching a screen hardly feels like paying.",
      "For this reason, some financial advisers recommend an old-fashioned method to clients who have debts: at the beginning of each week, they take out a fixed amount of cash and put it in an envelope.",
      "When the envelope is empty, the spending stops."
     ],
     [
      "Security experts raise a different concern.",
      "Electronic payments depend on electricity and computer networks.",
      "In the event of a power failure or a cyberattack, people without cash might be unable to buy even food or medicine.",
      "This is why several governments, including Sweden’s, now advise citizens to keep a small amount of cash at home."
     ],
     [
      "What will happen next?",
      "Few experts believe that cash will vanish completely in the near future.",
      "Some countries have already passed laws that require stores to accept it, at least for basic goods.",
      "Karin Olsson understands the reasons for such laws, but she hopes that her bakery will not be affected.",
      "Meanwhile, she has found her own solution for older customers who arrive with only coins in their pockets.",
      "“I give them the bread and write down their names,” she says.",
      "“They pay me when their grandchildren come to visit.”"
     ]
    ],
    "gloss": [
     [
      "cash",
      "מזומן"
     ],
     [
      "purchases",
      "קניות"
     ],
     [
      "change",
      "עודף / שינוי"
     ],
     [
      "benefit",
      "מרוויחים"
     ],
     [
      "robbed",
      "נשדדו"
     ],
     [
      "avoid paying taxes",
      "להתחמק מתשלום מסים"
     ],
     [
      "confident",
      "בטוח בעצמו"
     ],
     [
      "incomes",
      "הכנסות"
     ],
     [
      "left behind",
      "נשאר מאחור"
     ],
     [
      "pensioners",
      "גמלאים"
     ],
     [
      "tend to",
      "נוטים ל..."
     ],
     [
      "debts",
      "חובות"
     ],
     [
      "fixed amount",
      "סכום קבוע"
     ],
     [
      "envelope",
      "מעטפה"
     ],
     [
      "power failure",
      "הפסקת חשמל"
     ],
     [
      "citizens",
      "אזרחים"
     ],
     [
      "vanish",
      "להיעלם"
     ]
    ],
    "qs": [
     {
      "t": "mc",
      "p": 6,
      "w": 1,
      "q": "What does paragraph I describe?",
      "o": [
       "Why the Olssons opened a bakery.",
       "A change in the way people pay.",
       "How Sweden became a rich country.",
       "The kinds of stores young adults prefer."
      ],
      "a": [
       1
      ],
      "tr": [
       "N",
       "",
       "N",
       "T"
      ],
      "ev": [
       0,
       3
      ],
      "why": "The paragraph compares 1988 (coins and notes) with today (almost no cash). That is a change in how people pay."
     },
     {
      "t": "open",
      "p": 8,
      "w": 2,
      "q": "According to Karin Olsson, what did the family do every evening in the past?",
      "ins": "COMPLETE THE SENTENCE.",
      "leads": [
       "They"
      ],
      "ans": "counted money and took it to the bank.",
      "ok": [
       [
        [
         "count|counted|counting"
        ],
        [
         "money|cash|bank"
        ]
       ]
      ],
      "ev": [
       3
      ],
      "why": "“Used to” tells you it is about the past. After “They” change the verbs: counting → counted, taking → took."
     },
     {
      "t": "open",
      "p": 7,
      "w": 2,
      "q": "Why do governments support digital payments?",
      "ins": "COMPLETE THE ANSWER.",
      "leads": [
       "Because these payments make it harder for people to"
      ],
      "ans": "avoid paying taxes.",
      "ok": [
       [
        [
         "avoid|not"
        ],
        [
         "tax|taxes"
        ]
       ]
      ],
      "ev": [
       7
      ],
      "why": "The words “harder for people to” are in the text. Continue from there."
     },
     {
      "t": "two",
      "p": 10,
      "w": 3,
      "q": "What do we learn from paragraph III? Tick TWO correct answers.",
      "o": [
       "Some people may not have a bank account.",
       "Elderly people like to shop with their children.",
       "Some older people are not sure how to use a smartphone.",
       "Stores in Stockholm help pensioners to pay.",
       "Lund thinks that everyone has enjoyed the progress.",
       "People with low incomes prefer to pay by card."
      ],
      "a": [
       0,
       2
      ],
      "tr": [
       "",
       "N",
       "",
       "T",
       "O",
       "O"
      ],
      "ev": [
       1,
       2
      ],
      "why": "“Do not feel confident using one” = are not sure how to use it. It is Lund, not the stores, who helps pensioners."
     },
     {
      "t": "mc",
      "p": 6,
      "w": 4,
      "q": "What does paragraph IV explain?",
      "o": [
       "Why it costs more to pay by card.",
       "How the way we pay affects how much we spend.",
       "How to become a financial adviser.",
       "Why people should borrow money."
      ],
      "a": [
       1
      ],
      "tr": [
       "T",
       "",
       "T",
       "O"
      ],
      "ev": [
       1
      ],
      "why": "The whole paragraph is about one idea: we spend more by card and less with cash."
     },
     {
      "t": "open",
      "p": 8,
      "w": 4,
      "q": "What happens when there is no cash in the envelope?",
      "ins": "COMPLETE THE ANSWER.",
      "leads": [
       "People stop"
      ],
      "ans": "spending money.",
      "ok": [
       [
        [
         "spend|spending|buy|buying|paying|shopping"
        ]
       ]
      ],
      "ev": [
       4
      ],
      "why": "“There is no cash in the envelope” = “the envelope is empty”."
     },
     {
      "t": "open",
      "p": 8,
      "w": 5,
      "q": "Why do some governments advise people to keep cash at home?",
      "ins": "COMPLETE THE ANSWER.",
      "leads": [
       "Because in a power failure, people without cash might not be able to buy"
      ],
      "ans": "food or medicine.",
      "ok": [
       [
        [
         "food|medicine"
        ]
       ]
      ],
      "ev": [
       2
      ],
      "why": "“This is why” points back to the sentence before it: the reason is there."
     },
     {
      "t": "open",
      "p": 7,
      "w": 6,
      "q": "When do older customers who have only coins pay for the bread?",
      "ins": "COMPLETE THE SENTENCE.",
      "leads": [
       "They pay when"
      ],
      "ans": "their grandchildren come to visit.",
      "ok": [
       [
        [
         "grandchildren|grandchild|family|visit"
        ]
       ]
      ],
      "ev": [
       6
      ],
      "why": "The beginning “They pay when” is almost the same as in the text. Continue from there."
     }
    ]
   }
  ],
  "writing": {
   "min": 120,
   "max": 140,
   "pts": 40,
   "topic": "Some people think that high schools should teach students how to manage money. What is your opinion? Give reasons and examples to explain it.",
   "yes": [
    "Teenagers start to earn money.",
    "Adults must make difficult financial decisions.",
    "Not all parents can explain it."
   ],
   "no": [
    "There are already too many subjects.",
    "Parents should teach it at home.",
    "People learn from their own mistakes."
   ],
   "model": "In my opinion, every high school should teach students how to manage money. First of all, many young people start to earn money while they are still at school. For example, my friend works in a café, but he spends his whole salary in the first week of the month. A few simple lessons could help him save. In addition, adults have to make difficult financial decisions, such as taking a loan or renting an apartment. If students learn about these things early, they will make fewer mistakes later. However, some people say that parents should teach this subject at home. This is partly true, but not all parents know how to explain it. In conclusion, learning about money is as important as learning history, so it should be part of the school program."
  }
 },
 {
  "id": "g2",
  "paper": "G",
  "n": 2,
  "parts": [
   {
    "title": "A House for One Euro",
    "paras": [
     [
      "“House for sale.",
      "Price: one euro.”",
      "When British teacher Laura Finch first saw the advertisement, she assumed it was a joke.",
      "It was not.",
      "In the past decade, dozens of small towns in Italy have offered abandoned houses for less than the price of a cup of coffee.",
      "Two years later, Finch is the owner of a three-room stone house on a hill in Sicily, and she has the dust in her hair to prove it."
     ],
     [
      "The reason for these unusual offers is a problem that affects rural areas in many countries.",
      "Since the middle of the twentieth century, young people have been leaving the villages to look for work in large cities.",
      "The older residents remain, and when they die, their houses stay empty.",
      "Schools and shops close because there are not enough people to use them, and this makes even more people leave.",
      "“When I was a child, there were ninety pupils in our school,” says Pietro Greco, the mayor of Finch’s town.",
      "“In the year before it closed, there were seven.”"
     ],
     [
      "There is, of course, a catch.",
      "Buyers usually have to promise to repair the house within three years, and they pay a deposit of several thousand euros, which they lose if the work is not completed.",
      "The repairs themselves can cost far more than buyers expect.",
      "Many of the houses have no electricity or running water, and some do not even have a roof.",
      "Finch has already spent forty thousand euros.",
      "“The house was the cheapest part,” she says."
     ],
     [
      "Nevertheless, Greco is convinced that the project has been a success.",
      "More than sixty houses in his town have been sold, and most of the repairs have been carried out by local builders.",
      "Two restaurants and a small hotel have opened, and last year, for the first time in decades, the number of residents increased.",
      "Perhaps most importantly, he says, the people who never left have started to feel proud of their town again."
     ],
     [
      "Not everyone is as enthusiastic.",
      "Economist Sara Conti points out that many of the new owners use their houses only during the summer holidays.",
      "“A village that is full in August and empty in January still cannot support a school or a doctor,” she argues.",
      "In her view, towns should try to attract families who will live there all year round, for example by offering fast internet and jobs."
     ],
     [
      "Finch, however, is not a summer visitor.",
      "She teaches English online, so she can work from anywhere with a good internet connection.",
      "She has moved to Sicily permanently, and her elderly neighbors have taught her to make pasta and to argue about football.",
      "She admits that there have been moments when she wanted to give up, especially during the first winter, when rain came through the roof.",
      "“Would I do it again?” she asks.",
      "“Yes.",
      "But next time, I would look up before I signed.”"
     ]
    ],
    "gloss": [
     [
      "assumed",
      "הניחה, חשבה"
     ],
     [
      "abandoned",
      "נטוש"
     ],
     [
      "dust",
      "אבק"
     ],
     [
      "rural areas",
      "אזורים כפריים"
     ],
     [
      "residents",
      "תושבים"
     ],
     [
      "remain",
      "נשארים"
     ],
     [
      "mayor",
      "ראש העיר"
     ],
     [
      "a catch",
      "מלכוד, תנאי נסתר"
     ],
     [
      "deposit",
      "פיקדון"
     ],
     [
      "running water",
      "מים זורמים"
     ],
     [
      "Nevertheless",
      "למרות זאת"
     ],
     [
      "convinced",
      "משוכנע"
     ],
     [
      "carried out",
      "בוצעו"
     ],
     [
      "proud",
      "גאים"
     ],
     [
      "enthusiastic",
      "נלהבים"
     ],
     [
      "attract",
      "למשוך"
     ],
     [
      "permanently",
      "לתמיד"
     ],
     [
      "give up",
      "לוותר"
     ]
    ],
    "qs": [
     {
      "t": "mc",
      "p": 6,
      "w": 1,
      "q": "What do we learn about Laura Finch from paragraph I?",
      "o": [
       "Why she stopped teaching.",
       "How she reacted to the advertisement.",
       "Who showed her the advertisement.",
       "Why she likes drinking coffee in Italy."
      ],
      "a": [
       1
      ],
      "tr": [
       "N",
       "",
       "N",
       "T"
      ],
      "ev": [
       2
      ],
      "why": "“Assumed it was a joke” is her reaction. The coffee is only there to show how cheap the houses are."
     },
     {
      "t": "open",
      "p": 8,
      "w": 2,
      "q": "Why have young people been leaving the villages?",
      "ins": "COMPLETE THE ANSWER.",
      "leads": [
       "In order to"
      ],
      "ans": "look for work in (large) cities.",
      "ok": [
       [
        [
         "work|job|jobs"
        ]
       ]
      ],
      "ev": [
       1
      ],
      "why": "“To look for work” gives the purpose. After “In order to” use the base verb."
     },
     {
      "t": "mc",
      "p": 6,
      "w": 2,
      "q": "Why does the mayor give the number of pupils in the school?",
      "o": [
       "To show how much the town has changed.",
       "To explain why he became mayor.",
       "To show that the school was a good one.",
       "To ask teachers to come to the town."
      ],
      "a": [
       0
      ],
      "tr": [
       "",
       "N",
       "N",
       "N"
      ],
      "ev": [
       4,
       5
      ],
      "why": "Ninety pupils became seven. The numbers are an example of how the town became empty."
     },
     {
      "t": "two",
      "p": 10,
      "w": 3,
      "q": "What do we learn about the buyers from paragraph III? Tick TWO correct answers.",
      "o": [
       "They must finish the repairs within a limited time.",
       "They get money from the town for the repairs.",
       "They may lose money if they do not finish the work.",
       "They all spend forty thousand euros on repairs.",
       "They must be citizens of Italy.",
       "They usually know how much the repairs will cost."
      ],
      "a": [
       0,
       2
      ],
      "tr": [
       "",
       "O",
       "",
       "T",
       "N",
       "O"
      ],
      "ev": [
       1
      ],
      "why": "“Within three years” = a limited time. The deposit is the money they may lose. Only Finch spent forty thousand euros."
     },
     {
      "t": "open",
      "p": 7,
      "w": 4,
      "q": "Give ONE way in which the project has helped the town.",
      "ins": "ANSWER THE QUESTION.",
      "leads": [
       ""
      ],
      "ans": "Local builders got work. / Restaurants and a hotel opened. / There are more residents. / People feel proud again.",
      "ok": [
       [
        [
         "builder|builders|work|jobs"
        ]
       ],
       [
        [
         "restaurant|restaurants|hotel"
        ]
       ],
       [
        [
         "resident|residents|people|population"
        ],
        [
         "more|increased|increase|grew"
        ]
       ],
       [
        [
         "proud"
        ]
       ]
      ],
      "ev": [
       1,
       2,
       3
      ],
      "why": "There are several correct answers. Write only one, and make sure it is from paragraph IV."
     },
     {
      "t": "open",
      "p": 8,
      "w": 5,
      "q": "According to Conti, what is the problem with many of the new owners?",
      "ins": "COMPLETE THE SENTENCE.",
      "leads": [
       "They use their houses only"
      ],
      "ans": "during the summer (holidays).",
      "ok": [
       [
        [
         "summer|august|holiday|holidays"
        ]
       ]
      ],
      "ev": [
       1
      ],
      "why": "The beginning of the answer is in the text. Copy what comes after “only”."
     },
     {
      "t": "open",
      "p": 8,
      "w": 5,
      "q": "What kind of families should towns try to attract, according to Conti?",
      "ins": "COMPLETE THE ANSWER.",
      "leads": [
       "Families who will"
      ],
      "ans": "live there all year round.",
      "ok": [
       [
        [
         "live|stay|living"
        ],
        [
         "year|always|permanently|all"
        ]
       ]
      ],
      "ev": [
       3
      ],
      "why": "“In her view” introduces Conti’s opinion."
     },
     {
      "t": "open",
      "p": 7,
      "w": 6,
      "q": "Why is Finch able to live in Sicily and continue to work?",
      "ins": "COMPLETE THE ANSWER.",
      "leads": [
       "Because she"
      ],
      "ans": "teaches (English) online.",
      "ok": [
       [
        [
         "online|internet|anywhere|connection"
        ]
       ]
      ],
      "ev": [
       1
      ],
      "why": "“So” connects the reason (she teaches online) to the result."
     }
    ]
   }
  ],
  "writing": {
   "min": 120,
   "max": 140,
   "pts": 40,
   "topic": "Some people prefer to live in a small village, and others prefer to live in a big city. What is your opinion? Give reasons and examples to explain it.",
   "yes": [
    "It is quiet and the air is clean.",
    "People know one another.",
    "Children can play outside safely."
   ],
   "no": [
    "There are more jobs.",
    "There are more places to go out.",
    "Public transportation is better."
   ],
   "sides": [
    "For a small village",
    "For a big city"
   ],
   "model": "In my opinion, it is better to live in a small village than in a big city. First of all, life in a village is quieter and healthier. There is less traffic, the air is cleaner, and children can play outside safely. For example, my cousins live in a village in the Galilee, and they ride their bikes to school every day. In addition, people in a village know one another. When someone is ill, the neighbors bring food and offer help. However, some people say that there are not enough jobs in villages. This was a real problem in the past, but today many people can work from home. In conclusion, although a big city has more cinemas and shops, I would rather live in a quiet place."
  }
 }
];
const TOPICS = [
 "Studying at home or at school: what do you prefer?",
 "Is childhood the most important time of a person’s life?",
 "A project to help the environment at your school",
 "Must every pupil take part in the yearly school trip?",
 "Should there be more school trips?",
 "Should teenagers have a job after school?",
 "Changes that can make your school a better place to learn",
 "Is it important to study English?",
 "Which language, in addition to English, would you like to know?",
 "Is there too much emphasis on tests and grades?",
 "Which famous person would you like to give a talk at your school?",
 "Should all high school pupils do volunteer work?",
 "What is the best way to spend a vacation?",
 "Should schools be open five days a week instead of six?",
 "Should the school day begin later?",
 "What should schools do to prevent cheating on tests?",
 "At what age should children have their own cellphone?",
 "What do you think about cameras in public places?",
 "Should the age for a driver’s license be higher?"
];
// Start of each sentence in the recordings, in seconds.
const TIMES = {"a1-t1p3": [0.15, 6.05, 8.8, 12.17], "a1-t2p1": [2.78, 7.58, 11.9, 15.23], "a2-t1p1": [2.66, 7.26, 9.56, 11.43, 17.14], "a2-t2p2": [0.15, 2.09, 6.43, 11.08, 15.42], "c1-t1p2": [0.15, 3.47, 6.92, 12.1, 15.7, 17.68, 21.58, 23.86], "c2-t1p2": [0.15, 5.33, 8.54, 14.13, 17.96], "e1-t1p2": [0.15, 10.0, 12.02, 14.83, 20.31, 25.06], "e2-t1p4": [0.15, 3.86, 9.5, 16.07, 19.39, 21.9, 30.09, 32.62], "g1-t1p2": [0.15, 2.13, 8.08, 10.54, 18.77, 20.71, 22.5, 26.16], "g1-t1p6": [0.15, 1.85, 6.52, 12.93, 19.73, 26.58, 30.16], "g2-t1p3": [0.15, 2.41, 13.34, 17.5, 23.53, 26.6], "a1-t1p1": [2.14, 5.62, 10.9, 14.27], "a1-t2p3": [0.15, 2.49, 6.62, 9.65, 15.38], "a2-t1p3": [0.15, 3.79, 8.18, 11.91, 14.61], "a2-t2p4": [0.15, 2.98, 5.69, 9.93, 12.76], "c1-t1p4": [0.15, 5.52, 8.97, 13.08, 18.26, 23.21], "c2-t1p4": [0.15, 4.86, 7.69, 12.68, 15.92, 20.33, 22.71], "e1-t1p4": [0.15, 3.02, 7.39, 13.0, 15.85, 22.59], "e2-t1p2": [0.15, 2.47, 8.08, 13.7, 19.86, 23.7], "g1-t1p4": [0.15, 2.88, 9.1, 15.17, 27.69], "g2-t1p1": [2.51, 4.04, 5.85, 11.11, 12.49, 20.87], "g2-t1p5": [0.15, 2.92, 10.49, 17.95], "a1-t1p2": [0.15, 3.52, 7.76, 12.57, 15.57], "a1-t2p4": [0.15, 2.6, 7.01, 10.42, 14.57], "a2-t1p4": [0.15, 4.18, 7.97, 12.19], "a2-t2p1": [2.49, 5.57, 8.83, 11.66], "c1-t1p1": [2.64, 8.07, 11.05, 15.31, 21.52], "c2-t1p1": [2.66, 7.11, 11.44, 15.16, 20.02, 23.66], "e1-t1p1": [2.17, 6.47, 12.78, 16.74, 20.88], "e1-t1p5": [0.15, 5.16, 12.98, 19.48, 23.51], "e2-t1p3": [0.15, 5.09, 9.53, 11.93, 18.16, 23.1], "g1-t1p1": [2.4, 10.97, 14.29, 16.78, 26.27], "g1-t1p5": [0.15, 3.22, 7.73, 15.88], "g2-t1p2": [0.15, 6.46, 13.26, 17.99, 24.85, 31.57], "g2-t1p6": [0.15, 2.98, 8.35, 15.71, 23.38, 25.77, 27.0], "a1-t1p4": [0.15, 4.33, 8.37, 11.38], "a1-t2p2": [0.15, 4.62, 8.48, 11.14, 14.7], "a2-t1p2": [0.15, 2.0, 4.85, 9.9, 13.27, 17.21], "a2-t2p3": [0.15, 3.24, 7.14, 12.1, 14.89], "c1-t1p3": [0.15, 4.24, 8.08, 11.46, 15.81, 20.3, 25.53], "c2-t1p3": [0.15, 4.03, 8.37, 12.08, 16.96, 21.09, 27.98], "e1-t1p3": [0.15, 3.96, 11.1, 15.05, 20.74, 22.99, 29.22], "e2-t1p1": [2.64, 8.73, 14.25, 16.14, 19.4], "e2-t1p5": [0.15, 4.11, 7.54, 11.7, 15.3, 18.62], "g1-t1p3": [0.15, 5.16, 10.93, 15.26, 19.95], "g2-t1p4": [0.15, 4.86, 11.87, 20.12]};
