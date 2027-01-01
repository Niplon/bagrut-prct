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
 },
 {
  "id": "a3",
  "paper": "A",
  "n": 3,
  "parts": [
   {
    "title": "A Boat Full of Books",
    "paras": [
     [
      "Elin Berg is a librarian in Norway.",
      "Many people in her area live on small islands, and there are no libraries or bookstores there.",
      "So every week, Elin puts 2,000 books on a boat and takes them to the islands.",
      "People wait for her near the water, even when it rains."
     ],
     [
      "The boat visits ten islands.",
      "On every island, it stops for two hours.",
      "People come on the boat, choose books and drink hot chocolate.",
      "Children can also listen to a story.",
      "“The children run to the boat when they see it,” says Elin.",
      "“For them, it is the best day of the week.”"
     ],
     [
      "Last winter, there was a big storm, and the boat could not leave for three weeks.",
      "Elin was worried because many old people on the islands live alone.",
      "So she called them every evening and read to them on the phone.",
      "“Some of them asked me to read the same story again and again,” she says."
     ],
     [
      "Now the boat is old, and the engine often stops working.",
      "Elin needs money to fix it.",
      "People on the islands want to help.",
      "They are going to sell cakes and fish at a market in the spring.",
      "“They do not want to lose their library,” says Elin.",
      "“And I do not want to lose my readers.”"
     ]
    ],
    "gloss": [
     [
      "librarian",
      "ספרנית"
     ],
     [
      "islands",
      "איים"
     ],
     [
      "bookstores",
      "חנויות ספרים"
     ],
     [
      "choose",
      "לבחור"
     ],
     [
      "storm",
      "סערה"
     ],
     [
      "worried",
      "מודאגת"
     ],
     [
      "alone",
      "לבד"
     ],
     [
      "engine",
      "מנוע"
     ],
     [
      "fix",
      "לתקן"
     ],
     [
      "market",
      "שוק"
     ],
     [
      "lose",
      "לאבד"
     ]
    ],
    "qs": [
     {
      "t": "mc",
      "p": 6,
      "w": 1,
      "q": "What do we learn about the islands from paragraph I?",
      "o": [
       "It never rains there.",
       "They have no libraries.",
       "Elin lives on one of them."
      ],
      "a": [
       1
      ],
      "tr": [
       "O",
       "",
       "N"
      ],
      "ev": [
       1
      ],
      "why": "כתוב שאין שם ספריות ואין חנויות ספרים. על הגשם כתוב דווקא שהוא יורד.",
      "he": "מה לומדים על האיים מפסקה I?"
     },
     {
      "t": "open",
      "p": 7,
      "w": 1,
      "q": "How does Elin take the books to the islands?",
      "ins": "ANSWER THE QUESTION.",
      "leads": [
       ""
      ],
      "ans": "On a boat.",
      "ok": [
       [
        [
         "boat|ship"
        ]
       ]
      ],
      "ev": [
       2
      ],
      "why": "How שואל איך. במשפט כתוב על מה היא שמה את הספרים.",
      "he": "איך Elin מביאה את הספרים לאיים?"
     },
     {
      "t": "mc",
      "p": 7,
      "w": 2,
      "q": "What do we learn about the boat from paragraph II?",
      "o": [
       "Who built it.",
       "How much it costs.",
       "How long it stops on every island."
      ],
      "a": [
       2
      ],
      "tr": [
       "N",
       "N",
       ""
      ],
      "ev": [
       1
      ],
      "why": "two hours אומר כמה זמן: How long.",
      "he": "מה לומדים על הסירה מפסקה II?"
     },
     {
      "t": "open",
      "p": 7,
      "w": 2,
      "q": "What can people drink on the boat?",
      "ins": "ANSWER THE QUESTION.",
      "leads": [
       ""
      ],
      "ans": "Hot chocolate.",
      "ok": [
       [
        [
         "chocolate"
        ]
       ]
      ],
      "ev": [
       2
      ],
      "why": "המילה drink מופיעה גם בשאלה וגם בטקסט.",
      "he": "מה אפשר לשתות על הסירה?"
     },
     {
      "t": "open",
      "p": 7,
      "w": 3,
      "q": "Why was Elin worried?",
      "ins": "COMPLETE THE ANSWER.",
      "leads": [
       "Because many old people"
      ],
      "ans": "live alone.",
      "ok": [
       [
        [
         "alone"
        ]
       ]
      ],
      "ev": [
       1
      ],
      "why": "המילה because נותנת את הסיבה. ממשיכים את המשפט עד הסוף.",
      "he": "למה Elin הייתה מודאגת?"
     },
     {
      "t": "mc",
      "p": 6,
      "w": 3,
      "q": "What did Elin do when the boat could not leave?",
      "o": [
       "She read to people on the phone.",
       "She visited old people in their homes.",
       "She wrote a story about the storm."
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
       2
      ],
      "why": "הסירה לא יצאה, לכן היא לא יכלה לבקר. היא התקשרה וקראה בטלפון.",
      "he": "מה עשתה Elin כשהסירה לא יכלה לצאת?"
     },
     {
      "t": "open",
      "p": 7,
      "w": 4,
      "q": "Why does Elin need money?",
      "ins": "COMPLETE THE ANSWER.",
      "leads": [
       "To"
      ],
      "ans": "fix the boat (the engine).",
      "ok": [
       [
        [
         "fix|repair"
        ]
       ]
      ],
      "ev": [
       1
      ],
      "why": "אחרי To בא פועל. המילה it בטקסט היא המנוע של הסירה.",
      "he": "למה Elin צריכה כסף?"
     },
     {
      "t": "mc",
      "p": 6,
      "w": 4,
      "q": "What are the people on the islands going to do in the spring?",
      "o": [
       "Buy a new boat.",
       "Sell food at a market.",
       "Open a library."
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
       3
      ],
      "why": "cakes and fish הם אוכל: food.",
      "he": "מה אנשי האיים הולכים לעשות באביב?"
     }
    ]
   },
   {
    "title": "The Soup Competition",
    "paras": [
     [
      "Every November, the town of Darby in Canada has a soup competition.",
      "Anyone can take part, but there is one rule.",
      "People must make their soup from fruit and vegetables that grow in the area.",
      "The winner does not get money.",
      "The winner gets a tall white hat, like the hat of a real cook."
     ],
     [
      "Last year, forty people made soup for the competition.",
      "Visitors paid five dollars and tasted as many soups as they wanted.",
      "Then every visitor voted for the best soup.",
      "The town gave all the money to the local hospital.",
      "The hospital used it to buy new beds for children."
     ],
     [
      "The winner last year was Omar Haddad, a fifteen-year-old boy.",
      "He made pumpkin soup with apples.",
      "“My grandmother taught me how to make it,” he says.",
      "“It is a sweet soup, so I was sure that nobody would like it.",
      "I was very surprised when I heard my name!”"
     ],
     [
      "After the competition, a restaurant in Darby added Omar’s soup to its menu.",
      "Now Omar works there on Friday afternoons and helps in the kitchen.",
      "He wants to be a cook one day.",
      "But he will not take part in the competition this year.",
      "“I want to give other people a chance,” he explains."
     ]
    ],
    "gloss": [
     [
      "competition",
      "תחרות"
     ],
     [
      "take part",
      "להשתתף"
     ],
     [
      "rule",
      "כלל"
     ],
     [
      "area",
      "אזור"
     ],
     [
      "tasted",
      "טעמו"
     ],
     [
      "voted",
      "הצביעו"
     ],
     [
      "local",
      "מקומי"
     ],
     [
      "pumpkin",
      "דלעת"
     ],
     [
      "surprised",
      "מופתע"
     ],
     [
      "added",
      "הוסיפה"
     ],
     [
      "chance",
      "הזדמנות"
     ]
    ],
    "qs": [
     {
      "t": "open",
      "p": 7,
      "w": 1,
      "q": "When does the town have the soup competition?",
      "ins": "ANSWER THE QUESTION.",
      "leads": [
       ""
      ],
      "ans": "Every November.",
      "ok": [
       [
        [
         "november"
        ]
       ]
      ],
      "ev": [
       0
      ],
      "why": "When שואל מתי. מחפשים מילה של זמן.",
      "he": "מתי יש בעיירה תחרות מרקים?"
     },
     {
      "t": "mc",
      "p": 6,
      "w": 1,
      "q": "What is the rule of the competition?",
      "o": [
       "People must use fruit and vegetables from the area.",
       "People must pay five dollars.",
       "People must be good cooks."
      ],
      "a": [
       0
      ],
      "tr": [
       "",
       "P",
       "T"
      ],
      "ev": [
       2
      ],
      "why": "המשפט אחרי one rule מסביר מה הכלל. על חמישה דולרים כתוב בפסקה II.",
      "he": "מה הכלל של התחרות?"
     },
     {
      "t": "open",
      "p": 7,
      "w": 1,
      "q": "What does the winner get?",
      "ins": "ANSWER THE QUESTION.",
      "leads": [
       ""
      ],
      "ans": "A (tall white) hat.",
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
      "why": "יש שני משפטים על the winner. באחד כתוב מה הוא לא מקבל, ובשני מה הוא מקבל.",
      "he": "מה מקבל המנצח?"
     },
     {
      "t": "open",
      "p": 7,
      "w": 2,
      "q": "Who got the money from the competition?",
      "ins": "ANSWER THE QUESTION.",
      "leads": [
       ""
      ],
      "ans": "The (local) hospital.",
      "ok": [
       [
        [
         "hospital"
        ]
       ]
      ],
      "ev": [
       3
      ],
      "why": "gave to: העיר נתנה, בית החולים קיבל.",
      "he": "מי קיבל את הכסף מהתחרות?"
     },
     {
      "t": "mc",
      "p": 6,
      "w": 3,
      "q": "What do we learn about Omar’s soup?",
      "o": [
       "His grandmother sold it.",
       "Nobody liked it.",
       "It had fruit in it."
      ],
      "a": [
       2
      ],
      "tr": [
       "T",
       "O",
       ""
      ],
      "ev": [
       1
      ],
      "why": "apples הם פירות: fruit. Omar חשב שאף אחד לא יאהב את המרק, אבל הוא ניצח.",
      "he": "מה לומדים על המרק של Omar?"
     },
     {
      "t": "open",
      "p": 7,
      "w": 3,
      "q": "Why was Omar surprised when he heard his name?",
      "ins": "COMPLETE THE ANSWER.",
      "leads": [
       "Because he was sure that"
      ],
      "ans": "nobody would like his soup.",
      "ok": [
       [
        [
         "nobody|no|not|wouldn't|didn't|don't"
        ],
        [
         "like|love|want"
        ]
       ]
      ],
      "ev": [
       3
      ],
      "why": "ההתחלה was sure that מופיעה גם בטקסט. ממשיכים משם.",
      "he": "למה Omar הופתע כששמע את השם שלו?"
     },
     {
      "t": "open",
      "p": 7,
      "w": 4,
      "q": "Why will Omar not take part in the competition this year?",
      "ins": "COMPLETE THE ANSWER.",
      "leads": [
       "Because he wants to"
      ],
      "ans": "give other people a chance.",
      "ok": [
       [
        [
         "chance|others|other"
        ]
       ]
      ],
      "ev": [
       4
      ],
      "why": "המשפט האחרון בפסקה מסביר (explains) למה.",
      "he": "למה Omar לא ישתתף בתחרות השנה?"
     }
    ]
   }
  ]
 },
 {
  "id": "a4",
  "paper": "A",
  "n": 4,
  "parts": [
   {
    "title": "Plates You Can Eat",
    "paras": [
     [
      "Most people throw away paper plates after a picnic.",
      "But a small company in Greece makes a different kind of plate.",
      "After you finish your food, you can eat the plate too!",
      "The company makes the plates from wheat, and they taste like bread.",
      "They come in three sizes and two colors."
     ],
     [
      "Nikos Pappas started the company four years ago.",
      "Before that, he worked at a restaurant on the beach.",
      "Every evening, he saw plastic plates and cups on the sand.",
      "Birds and fish tried to eat the plastic, and some of them died.",
      "Nikos wanted to find a way to stop this."
     ],
     [
      "It was not easy to make a good plate.",
      "The first plates broke when people put hot food on them.",
      "Nikos tried again and again for a year.",
      "Now his plates are strong, and they can hold hot soup for thirty minutes.",
      "If you are not hungry, you can give the plate to a dog or put it in the garden.",
      "After a month, nothing is left of it."
     ],
     [
      "Today, many schools and restaurants buy the plates.",
      "But they cost more than plastic plates, so some people do not want to use them.",
      "Nikos hopes that the price will go down soon.",
      "He also has a new plan.",
      "“We are trying to make cups,” he says.",
      "“Children always ask me for a chocolate cup.",
      "Maybe next year!”"
     ]
    ],
    "gloss": [
     [
      "throw away",
      "זורקים לפח"
     ],
     [
      "company",
      "חברה (עסק)"
     ],
     [
      "wheat",
      "חיטה"
     ],
     [
      "sizes",
      "גדלים"
     ],
     [
      "sand",
      "חול"
     ],
     [
      "died",
      "מתו"
     ],
     [
      "broke",
      "נשברו"
     ],
     [
      "hold",
      "להחזיק"
     ],
     [
      "nothing is left",
      "לא נשאר כלום"
     ],
     [
      "cost",
      "עולים (כסף)"
     ],
     [
      "price",
      "מחיר"
     ]
    ],
    "qs": [
     {
      "t": "mc",
      "p": 7,
      "w": 1,
      "q": "What is special about the plates?",
      "o": [
       "You can use them many times.",
       "They are made from paper.",
       "You can eat them."
      ],
      "a": [
       2
      ],
      "tr": [
       "N",
       "T",
       ""
      ],
      "ev": [
       2
      ],
      "why": "הפסקה אומרת שזו צלחת אחרת (different): אפשר לאכול אותה.",
      "he": "מה מיוחד בצלחות?"
     },
     {
      "t": "open",
      "p": 6,
      "w": 1,
      "q": "What do the plates taste like?",
      "ins": "COMPLETE THE SENTENCE.",
      "leads": [
       "They taste like"
      ],
      "ans": "bread.",
      "ok": [
       [
        [
         "bread"
        ]
       ]
      ],
      "ev": [
       3
      ],
      "why": "ההתחלה מופיעה בטקסט מילה במילה.",
      "he": "איזה טעם יש לצלחות?"
     },
     {
      "t": "open",
      "p": 7,
      "w": 2,
      "q": "Where did Nikos work before he started the company?",
      "ins": "ANSWER THE QUESTION.",
      "leads": [
       ""
      ],
      "ans": "At a restaurant (on the beach).",
      "ok": [
       [
        [
         "restaurant|beach"
        ]
       ]
      ],
      "ev": [
       1
      ],
      "why": "Before that פירושו לפני שהקים את החברה.",
      "he": "איפה Nikos עבד לפני שהקים את החברה?"
     },
     {
      "t": "mc",
      "p": 7,
      "w": 2,
      "q": "Why did Nikos start the company?",
      "o": [
       "He wanted to open a restaurant.",
       "He saw that plastic was bad for animals.",
       "He liked to eat on the beach."
      ],
      "a": [
       1
      ],
      "tr": [
       "T",
       "",
       "T"
      ],
      "ev": [
       3
      ],
      "why": "הוא ראה שבעלי חיים מתים מהפלסטיק ורצה לעצור את זה.",
      "he": "למה Nikos הקים את החברה?"
     },
     {
      "t": "mc",
      "p": 7,
      "w": 3,
      "q": "What was the problem with the first plates?",
      "o": [
       "They broke when the food was hot.",
       "They cost too much money.",
       "They did not taste good."
      ],
      "a": [
       0
      ],
      "tr": [
       "",
       "P",
       "N"
      ],
      "ev": [
       1
      ],
      "why": "המחיר מופיע רק בפסקה IV. כאן הבעיה היא broke.",
      "he": "מה הייתה הבעיה עם הצלחות הראשונות?"
     },
     {
      "t": "open2",
      "p": 12,
      "w": 3,
      "q": "What can you do with the plate if you are not hungry?",
      "ins": "GIVE TWO ANSWERS.",
      "leads": [
       "You can",
       "You can"
      ],
      "ans": [
       "give it to a dog.",
       "put it in the garden."
      ],
      "ok": [
       [
        [
         [
          "dog|dogs"
         ]
        ]
       ],
       [
        [
         [
          "garden"
         ]
        ]
       ]
      ],
      "ev": [
       4
      ],
      "why": "המילה or מחברת בין שתי האפשרויות.",
      "he": "מה אפשר לעשות עם הצלחת אם לא רעבים?"
     },
     {
      "t": "open",
      "p": 7,
      "w": 4,
      "q": "Why do some people not want to use the plates?",
      "ins": "COMPLETE THE ANSWER.",
      "leads": [
       "Because they cost"
      ],
      "ans": "more than plastic plates.",
      "ok": [
       [
        [
         "more|much|lot"
        ]
       ]
      ],
      "ev": [
       1
      ],
      "why": "המילה so מחברת בין הסיבה (המחיר) לתוצאה.",
      "he": "למה יש אנשים שלא רוצים להשתמש בצלחות?"
     }
    ]
   },
   {
    "title": "The House of Clocks",
    "paras": [
     [
      "Tick, tock!",
      "This is the first thing you hear when you walk into Walter Green’s house in Scotland.",
      "Walter has 600 clocks, and they are in every room.",
      "There is even one in the shower.",
      "Five years ago, he opened his house to visitors.",
      "Now it is a small museum."
     ],
     [
      "Walter got his first clock when he was nine years old.",
      "He found it in the street near his school, but it did not work.",
      "Walter took it home and showed it to his father.",
      "They fixed the clock together in one weekend.",
      "“I was so happy that I started to look for more old clocks,” says Walter."
     ],
     [
      "It is hard work to take care of 600 clocks.",
      "Walter cleans ten clocks every morning.",
      "Twice a year, he has to change the time on all of them.",
      "It takes him two days!",
      "His wife, Rose, does not help him.",
      "“I love Walter,” she laughs, “but I need quiet at night, so I sleep with earplugs.”"
     ],
     [
      "Visitors do not have to buy a ticket, but they must do one thing.",
      "Before they leave, they write a story about a clock from their own home.",
      "They write it in a big green book.",
      "Walter reads the stories in the evening.",
      "“Some are funny, and some are sad,” he says.",
      "“But I remember all of them.”"
     ]
    ],
    "gloss": [
     [
      "visitors",
      "מבקרים"
     ],
     [
      "museum",
      "מוזאון"
     ],
     [
      "fixed",
      "תיקנו"
     ],
     [
      "together",
      "ביחד"
     ],
     [
      "take care of",
      "לטפל ב..."
     ],
     [
      "Twice",
      "פעמיים"
     ],
     [
      "quiet",
      "שקט"
     ],
     [
      "earplugs",
      "אטמי אוזניים"
     ],
     [
      "ticket",
      "כרטיס"
     ],
     [
      "their own",
      "שלהם"
     ]
    ],
    "qs": [
     {
      "t": "mc",
      "p": 7,
      "w": 1,
      "q": "What do we learn about Walter’s house from paragraph I?",
      "o": [
       "When he bought it.",
       "People can visit it.",
       "There are clocks only in one room."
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
      "why": "opened his house to visitors פירושו שאנשים יכולים לבקר בו.",
      "he": "מה לומדים על הבית של Walter מפסקה I?"
     },
     {
      "t": "open",
      "p": 6,
      "w": 2,
      "q": "How old was Walter when he got his first clock?",
      "ins": "ANSWER THE QUESTION.",
      "leads": [
       ""
      ],
      "ans": "Nine (years old).",
      "ok": [
       [
        [
         "nine|9"
        ]
       ]
      ],
      "ev": [
       0
      ],
      "why": "How old שואל על גיל. מחפשים מספר.",
      "he": "בן כמה היה Walter כשקיבל את השעון הראשון שלו?"
     },
     {
      "t": "mc",
      "p": 7,
      "w": 2,
      "q": "What do we learn about Walter’s first clock?",
      "o": [
       "His father gave it to him.",
       "He bought it near his school.",
       "It did not work when he found it."
      ],
      "a": [
       2
      ],
      "tr": [
       "T",
       "O",
       ""
      ],
      "ev": [
       1
      ],
      "why": "הוא מצא (found) את השעון ברחוב. הוא לא קנה אותו ולא קיבל אותו מאבא.",
      "he": "מה לומדים על השעון הראשון של Walter?"
     },
     {
      "t": "open",
      "p": 7,
      "w": 2,
      "q": "Who helped Walter fix the clock?",
      "ins": "ANSWER THE QUESTION.",
      "leads": [
       ""
      ],
      "ans": "His father.",
      "ok": [
       [
        [
         "father|dad"
        ]
       ]
      ],
      "ev": [
       2,
       3
      ],
      "why": "They הם Walter ואבא שלו. קוראים גם את המשפט הקודם.",
      "he": "מי עזר ל־Walter לתקן את השעון?"
     },
     {
      "t": "open",
      "p": 6,
      "w": 3,
      "q": "How many clocks does Walter clean every morning?",
      "ins": "ANSWER THE QUESTION.",
      "leads": [
       ""
      ],
      "ans": "Ten.",
      "ok": [
       [
        [
         "ten|10"
        ]
       ]
      ],
      "ev": [
       1
      ],
      "why": "יש בפסקה כמה מספרים. לוקחים את המספר שליד cleans ו־every morning.",
      "he": "כמה שעונים Walter מנקה בכל בוקר?"
     },
     {
      "t": "mc",
      "p": 7,
      "w": 3,
      "q": "Why does Rose sleep with earplugs?",
      "o": [
       "She needs quiet at night.",
       "She works at night.",
       "Walter asked her to do it."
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
       5
      ],
      "why": "המילה so מראה את הסיבה: היא צריכה שקט בלילה.",
      "he": "למה Rose ישנה עם אטמי אוזניים?"
     },
     {
      "t": "open",
      "p": 7,
      "w": 4,
      "q": "What must visitors do before they leave?",
      "ins": "COMPLETE THE ANSWER.",
      "leads": [
       "They must write"
      ],
      "ans": "a story about a clock (from their home).",
      "ok": [
       [
        [
         "story|stories"
        ]
       ]
      ],
      "ev": [
       1
      ],
      "why": "מחפשים את Before they leave. התשובה באותו משפט.",
      "he": "מה המבקרים חייבים לעשות לפני שהם הולכים?"
     }
    ]
   }
  ]
 },
 {
  "id": "c3",
  "paper": "C",
  "n": 3,
  "parts": [
   {
    "title": "Do We Think Better When We Walk?",
    "paras": [
     [
      "Dana Levin, a high school student from Haifa, has a strange habit.",
      "When she has to write a story for school, she does not sit at her desk.",
      "Instead, she puts on her shoes and goes for a walk.",
      "“When I walk, the ideas just come to me,” she says.",
      "“When I sit in front of an empty page, I can’t think of anything.”",
      "Her brother laughs at her.",
      "He believes that she simply doesn’t like doing homework."
     ],
     [
      "Is Dana right?",
      "Researchers at Milford College wanted to find out if walking really helps people think of new ideas.",
      "They divided 100 students into two groups.",
      "One group walked for fifteen minutes, and the other group sat in a quiet room.",
      "Then the students saw simple objects, such as a brick or a shoe.",
      "They had to think of as many ways as possible to use each object.",
      "The students who walked had almost twice as many ideas as the students who sat."
     ],
     [
      "In the second experiment, the students got a different kind of task.",
      "This time, they had to solve math problems, and each problem had only one correct answer.",
      "The result was a surprise.",
      "Students who sat in the quiet room did better than those who walked.",
      "“Walking helps your mind move freely from one idea to another,” explains Dr. Paul Reyes, who led the research.",
      "“But when you need to find one correct answer, you have to concentrate, and then it is better to sit.”"
     ],
     [
      "The researchers also wanted to know if it is important where people walk.",
      "So they asked some students to walk outside in a park and others to walk on a machine in front of a white wall.",
      "Both groups had the same number of good ideas.",
      "“You don’t need a beautiful view,” says Reyes.",
      "“You can walk around your living room.”",
      "Some teachers have already started to use this advice.",
      "Before a writing lesson, they take their classes for a short walk around the school."
     ]
    ],
    "gloss": [
     [
      "strange habit",
      "הרגל מוזר"
     ],
     [
      "Instead",
      "במקום זה"
     ],
     [
      "Researchers",
      "חוקרים"
     ],
     [
      "divided",
      "חילקו"
     ],
     [
      "objects",
      "חפצים"
     ],
     [
      "brick",
      "לבנה (לבנייה)"
     ],
     [
      "twice as many",
      "פי שניים"
     ],
     [
      "experiment",
      "ניסוי"
     ],
     [
      "solve",
      "לפתור"
     ],
     [
      "mind",
      "מוח, מחשבה"
     ],
     [
      "concentrate",
      "להתרכז"
     ],
     [
      "view",
      "נוף"
     ],
     [
      "advice",
      "עצה"
     ]
    ],
    "qs": [
     {
      "t": "mc",
      "p": 8,
      "w": 1,
      "q": "What do we learn about Dana from paragraph I?",
      "o": [
       "Which stories she likes to read.",
       "Why she is angry with her brother.",
       "What helps her think of ideas.",
       "When she does her homework."
      ],
      "a": [
       2
      ],
      "tr": [
       "T",
       "N",
       "",
       "N"
      ],
      "ev": [
       3
      ],
      "why": "היא אומרת שהרעיונות באים כשהיא הולכת. בשאר התשובות יש דברים שלא כתובים בפסקה.",
      "he": "מה לומדים על Dana מפסקה I?"
     },
     {
      "t": "open",
      "p": 8,
      "w": 2,
      "q": "What did the researchers want to find out?",
      "ins": "COMPLETE THE SENTENCE.",
      "leads": [
       "They wanted to find out if walking"
      ],
      "ans": "helps people think of new ideas.",
      "ok": [
       [
        [
         "idea|ideas|think"
        ]
       ]
      ],
      "ev": [
       1
      ],
      "why": "ההתחלה wanted to find out if walking מופיעה בטקסט. ממשיכים משם.",
      "he": "מה החוקרים רצו לגלות?"
     },
     {
      "t": "two",
      "p": 16,
      "w": 2,
      "q": "What do we learn about the first experiment from paragraph II? Tick TWO correct answers.",
      "o": [
       "Where the students walked.",
       "How long one group walked.",
       "How the researchers chose the students.",
       "Which object the students liked best.",
       "Which group had more ideas.",
       "Why some students did not finish."
      ],
      "a": [
       1,
       4
      ],
      "tr": [
       "P",
       "",
       "N",
       "T",
       "",
       "N"
      ],
      "ev": [
       3,
       6
      ],
      "why": "fifteen minutes עונה על How long. twice as many ideas אומר לאיזו קבוצה היו יותר רעיונות. איפה הלכו כתוב רק בפסקה IV, ועל ניסוי אחר.",
      "he": "מה לומדים על הניסוי הראשון מפסקה II? סמנו שתי תשובות."
     },
     {
      "t": "open",
      "p": 8,
      "w": 3,
      "q": "What did the students have to do in the second experiment?",
      "ins": "COMPLETE THE ANSWER.",
      "leads": [
       "They had to"
      ],
      "ans": "solve math problems.",
      "ok": [
       [
        [
         "math|maths|problem|problems"
        ]
       ],
       [
        [
         "correct"
        ],
        [
         "answer|answers"
        ]
       ]
      ],
      "ev": [
       1
      ],
      "why": "had to מופיע גם בטקסט. אחריו כתוב מה עשו.",
      "he": "מה התלמידים היו צריכים לעשות בניסוי השני?"
     },
     {
      "t": "mc",
      "p": 8,
      "w": 3,
      "q": "According to Dr. Reyes, when is it better to sit?",
      "o": [
       "When we need to find one correct answer.",
       "When we want to have many new ideas.",
       "When we feel tired after a walk.",
       "When we want our mind to move freely."
      ],
      "a": [
       0
      ],
      "tr": [
       "",
       "O",
       "N",
       "O"
      ],
      "ev": [
       5
      ],
      "why": "המילה But מפרידה: ללכת טוב לרעיונות, לשבת טוב לתשובה אחת נכונה.",
      "he": "לפי Dr. Reyes, מתי עדיף לשבת?"
     },
     {
      "t": "open2",
      "p": 14,
      "w": 4,
      "q": "Where did the students walk in the experiment in paragraph IV?",
      "ins": "COMPLETE THE SENTENCE.",
      "leads": [
       "Some students walked",
       "Other students walked"
      ],
      "ans": [
       "outside in a park.",
       "on a machine (in front of a white wall)."
      ],
      "ok": [
       [
        [
         [
          "park|outside"
         ]
        ]
       ],
       [
        [
         [
          "machine|wall"
         ]
        ]
       ]
      ],
      "ev": [
       1
      ],
      "why": "some ו־others מראים שיש שתי קבוצות ושני מקומות.",
      "he": "איפה התלמידים הלכו בניסוי שבפסקה IV?"
     },
     {
      "t": "open",
      "p": 8,
      "w": 4,
      "q": "What was the result of the experiment in paragraph IV?",
      "ins": "COMPLETE THE SENTENCE.",
      "leads": [
       "Both groups had"
      ],
      "ans": "the same number of good ideas.",
      "ok": [
       [
        [
         "same|equal"
        ]
       ]
      ],
      "ev": [
       2
      ],
      "why": "Both groups had מופיע בטקסט מילה במילה.",
      "he": "מה הייתה התוצאה של הניסוי שבפסקה IV?"
     }
    ]
   }
  ],
  "writing": {
   "min": 70,
   "max": 90,
   "pts": 30,
   "topic": "Should all high school pupils do volunteer work? Give reasons to explain your opinion.",
   "yes": [
    "They help people who need it.",
    "They learn to be responsible.",
    "They meet new people."
   ],
   "no": [
    "Pupils have a lot of homework and tests.",
    "Some pupils have to work after school.",
    "People should choose to help."
   ],
   "model": "In my opinion, all high school pupils should do volunteer work. First of all, they can help people who really need it. For example, my friend visits an old woman every week, and they play cards together. In addition, pupils learn to be responsible because somebody is waiting for them. However, some people say that pupils have too many tests. This is true, but one or two hours a week is not a lot. In conclusion, volunteer work is good for everyone."
  }
 },
 {
  "id": "c4",
  "paper": "C",
  "n": 4,
  "parts": [
   {
    "title": "The River That Came Back",
    "paras": [
     [
      "Thirty years ago, nobody in the town of Hollin wanted to live near the river.",
      "The water was brown and smelled terrible, and there were no fish in it.",
      "Two factories put their dirty water into the river every day, and people threw old tires and broken furniture into it.",
      "“My mother told us never to touch the water,” remembers Nora Quinn, who grew up there.",
      "“In the summer, we kept our windows closed because of the smell.”"
     ],
     [
      "The change began with a school project.",
      "A biology teacher asked his pupils to test the water in the river.",
      "The results were so bad that the pupils wrote a letter to the local newspaper.",
      "A week later, hundreds of people came to a meeting and demanded new rules for the factories.",
      "At first, the factory owners refused to change anything because it was too expensive.",
      "But after two years, a new law forced them to clean their water."
     ],
     [
      "The people of Hollin did not wait for the factories.",
      "Every Saturday, groups of volunteers went to the river and took out the garbage.",
      "In the first year alone, they found 400 tires, 60 bicycles and even a piano.",
      "They also planted trees on both sides of the river.",
      "The trees hold the earth, so it doesn’t fall into the water when it rains.",
      "Slowly, the water became clear."
     ],
     [
      "The first fish returned in 2006, and after them came birds and turtles.",
      "Today, families have picnics near the river, and children swim in it in the summer.",
      "Nora Quinn now lives in a house with a view of the river.",
      "Twice a year, she helps groups of pupils test the water.",
      "“I want them to know that this river was almost dead,” she says.",
      "“And I want them to remember who saved it: pupils like them.”"
     ]
    ],
    "gloss": [
     [
      "smelled terrible",
      "הסריחו"
     ],
     [
      "factories",
      "מפעלים"
     ],
     [
      "tires",
      "צמיגים"
     ],
     [
      "furniture",
      "רהיטים"
     ],
     [
      "grew up",
      "גדלה"
     ],
     [
      "demanded",
      "דרשו"
     ],
     [
      "owners",
      "בעלים"
     ],
     [
      "refused",
      "סירבו"
     ],
     [
      "law",
      "חוק"
     ],
     [
      "forced",
      "הכריח"
     ],
     [
      "volunteers",
      "מתנדבים"
     ],
     [
      "garbage",
      "זבל"
     ],
     [
      "clear",
      "צלולים"
     ],
     [
      "turtles",
      "צבים"
     ],
     [
      "saved",
      "הציל"
     ]
    ],
    "qs": [
     {
      "t": "mc",
      "p": 8,
      "w": 1,
      "q": "What do we learn about the river from paragraph I?",
      "o": [
       "How people cleaned it.",
       "Why it was so dirty.",
       "How it got its name.",
       "What fish lived in it."
      ],
      "a": [
       1
      ],
      "tr": [
       "P",
       "",
       "N",
       "O"
      ],
      "ev": [
       2
      ],
      "why": "המפעלים והאנשים לכלכו את הנהר. דגים לא היו בו בכלל, והניקוי מתחיל רק בפסקאות הבאות.",
      "he": "מה לומדים על הנהר מפסקה I?"
     },
     {
      "t": "open",
      "p": 8,
      "w": 1,
      "q": "What did Nora Quinn’s mother tell her children?",
      "ins": "COMPLETE THE ANSWER.",
      "leads": [
       "Never to"
      ],
      "ans": "touch the water.",
      "ok": [
       [
        [
         "touch"
        ]
       ]
      ],
      "ev": [
       3
      ],
      "why": "never to מופיע גם בטקסט. ממשיכים משם.",
      "he": "מה אמרה אימא של Nora Quinn לילדים שלה?"
     },
     {
      "t": "open",
      "p": 8,
      "w": 2,
      "q": "What did the pupils do after they saw the results of the test?",
      "ins": "COMPLETE THE ANSWER.",
      "leads": [
       "They"
      ],
      "ans": "wrote a letter to the (local) newspaper.",
      "ok": [
       [
        [
         "letter|newspaper"
        ]
       ]
      ],
      "ev": [
       2
      ],
      "why": "so bad that מחבר בין התוצאות לבין מה שהתלמידים עשו.",
      "he": "מה עשו התלמידים אחרי שראו את תוצאות הבדיקה?"
     },
     {
      "t": "mc",
      "p": 8,
      "w": 2,
      "q": "Why did the factory owners refuse to change anything?",
      "o": [
       "They thought the water was clean.",
       "They did not read the newspaper.",
       "A new law did not allow it.",
       "It cost too much money."
      ],
      "a": [
       3
      ],
      "tr": [
       "N",
       "T",
       "O",
       ""
      ],
      "ev": [
       4
      ],
      "why": "too expensive פירושו שזה עלה יותר מדי כסף. החוק דווקא הכריח אותם לשנות.",
      "he": "למה בעלי המפעלים סירבו לשנות משהו?"
     },
     {
      "t": "two",
      "p": 16,
      "w": 3,
      "q": "What do we learn about the volunteers from paragraph III? Tick TWO correct answers.",
      "o": [
       "They worked at the river every week.",
       "They got money for their work.",
       "They sold the bicycles that they found.",
       "They planted trees near the river.",
       "They began after the factories stopped.",
       "They played the piano for visitors."
      ],
      "a": [
       0,
       3
      ],
      "tr": [
       "",
       "N",
       "T",
       "",
       "O",
       "T"
      ],
      "ev": [
       1,
       3
      ],
      "why": "Every Saturday = every week. המתנדבים לא חיכו למפעלים (did not wait).",
      "he": "מה לומדים על המתנדבים מפסקה III? סמנו שתי תשובות."
     },
     {
      "t": "open",
      "p": 8,
      "w": 4,
      "q": "When did fish come back to the river?",
      "ins": "ANSWER THE QUESTION.",
      "leads": [
       ""
      ],
      "ans": "In 2006.",
      "ok": [
       [
        [
         "2006"
        ]
       ]
      ],
      "ev": [
       0
      ],
      "why": "returned = came back. מחפשים שנה.",
      "he": "מתי חזרו דגים לנהר?"
     },
     {
      "t": "open2",
      "p": 14,
      "w": 4,
      "q": "What do people do at the river today?",
      "ins": "COMPLETE THE SENTENCE.",
      "leads": [
       "Families",
       "Children"
      ],
      "ans": [
       "have picnics (near the river).",
       "swim (in the summer)."
      ],
      "ok": [
       [
        [
         [
          "picnic|picnics"
         ]
        ]
       ],
       [
        [
         [
          "swim|swimming|swims"
         ]
        ]
       ]
      ],
      "ev": [
       1
      ],
      "why": "המילה Today מראה את המשפט. יש בו משפחות וגם ילדים.",
      "he": "מה אנשים עושים היום ליד הנהר?"
     }
    ]
   }
  ],
  "writing": {
   "min": 70,
   "max": 90,
   "pts": 30,
   "topic": "What is the best way to spend a vacation? Give reasons to explain your opinion.",
   "yes": [
    "You can see new places.",
    "You spend time with friends.",
    "Being outside is healthy."
   ],
   "no": [
    "You can rest and sleep.",
    "It does not cost money.",
    "You have time for hobbies."
   ],
   "sides": [
    "Reasons to travel",
    "Reasons to stay at home"
   ],
   "model": "In my opinion, the best way to spend a vacation is to go camping with friends. First of all, we are outside all day, and this is healthy. For example, last summer we walked near the Jordan River and swam in cold water. In addition, camping does not cost a lot of money because we sleep in a tent. However, some people say that it is not comfortable. This is true, but we laugh about it later. In conclusion, a simple vacation can be the best one."
  }
 },
 {
  "id": "e3",
  "paper": "E",
  "n": 3,
  "parts": [
   {
    "title": "Cooling the City",
    "paras": [
     [
      "On a hot afternoon last July, the thermometer outside Rosa Mendes’s apartment showed 41 degrees.",
      "In a village only twenty kilometers away, it was six degrees cooler.",
      "This difference is not unusual.",
      "Cities are often much hotter than the countryside around them, especially at night, and the number of extremely hot days is rising.",
      "For elderly people like Mendes, who lives on the top floor, the heat is not only unpleasant.",
      "It can be dangerous."
     ],
     [
      "Why do cities become so hot?",
      "One reason is the materials they are built from.",
      "Roads, walls and dark roofs absorb the heat of the sun during the day and release it slowly after dark.",
      "“A city is like a stone oven,” says engineer David Okoro.",
      "“Even when the fire is out, it stays hot for hours.”",
      "Air conditioners make the situation worse.",
      "They cool our homes, but they push hot air out into the street.",
      "So the more we use them, the hotter the city becomes."
     ],
     [
      "In Mendes’s city, the local government decided to try a simple solution: white paint.",
      "Since light colors reflect sunlight instead of absorbing it, workers painted the roofs of 300 buildings white.",
      "Okoro’s team measured the temperature before and after the work.",
      "The apartments directly under the white roofs were up to four degrees cooler than before.",
      "“I can finally sleep at night,” says Mendes.",
      "The paint is cheap, but it has a disadvantage: it gets dirty and must be renewed every few years."
     ],
     [
      "Trees are another way to achieve the same goal.",
      "A street with large trees can be several degrees cooler than a street without them, because the leaves provide shade.",
      "However, planting trees in a crowded city is complicated.",
      "There are pipes and cables under the ground, and a young tree needs about fifteen years to grow big enough to give real shade.",
      "“People want results by next summer,” says Okoro.",
      "“With trees, we are really working for our children.”"
     ],
     [
      "Experts agree that no single method is enough.",
      "They recommend combining white roofs, trees and better public transportation.",
      "They also advise cities to begin with the neighborhoods that suffer most.",
      "These are often poor areas, where there are few parks and many people cannot afford air conditioning.",
      "Mendes has her own advice for the mayor.",
      "“Take a walk with me in August,” she says.",
      "“After ten minutes in my street, you will want to plant a tree.”"
     ]
    ],
    "gloss": [
     [
      "absorb",
      "סופגים"
     ],
     [
      "release",
      "משחררים"
     ],
     [
      "reflect",
      "מחזירים (אור)"
     ],
     [
      "renewed",
      "לחדש"
     ],
     [
      "shade",
      "צל"
     ],
     [
      "cables",
      "כבלים"
     ],
     [
      "afford",
      "להרשות לעצמם"
     ]
    ],
    "qs": [
     {
      "t": "mc",
      "p": 8,
      "w": 1,
      "q": "What does paragraph I describe?",
      "o": [
       "Why elderly people move to villages.",
       "How hot cities are compared to the areas around them.",
       "How people can protect themselves from the heat.",
       "Why Rosa Mendes chose to live on the top floor."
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
       3
      ],
      "why": "הפסקה משווה בין העיר לכפר ליד: 41 מעלות לעומת שש מעלות פחות."
     },
     {
      "t": "open",
      "p": 8,
      "w": 2,
      "q": "What do walls and dark roofs do after dark?",
      "ins": "COMPLETE THE ANSWER.",
      "leads": [
       "They"
      ],
      "ans": "release the heat (slowly).",
      "ok": [
       [
        [
         "release|releases|releasing"
        ]
       ],
       [
        [
         "hot"
        ]
       ]
      ],
      "ev": [
       2
      ],
      "why": "במשפט יש יום ולילה. לוקחים רק את החלק של after dark. המילה it היא החום."
     },
     {
      "t": "mc",
      "p": 8,
      "w": 2,
      "q": "What do we learn about air conditioners from paragraph II?",
      "o": [
       "They make the streets hotter.",
       "They do not cool homes well.",
       "They are too expensive to use.",
       "They stay hot for hours."
      ],
      "a": [
       0
      ],
      "tr": [
       "",
       "O",
       "P",
       "T"
      ],
      "ev": [
       6
      ],
      "why": "הם מקררים את הבית, אבל פולטים אוויר חם לרחוב. המחיר נזכר רק בפסקה V."
     },
     {
      "t": "open",
      "p": 8,
      "w": 3,
      "q": "Why did the workers paint the roofs white?",
      "ins": "COMPLETE THE ANSWER.",
      "leads": [
       "Because light colors"
      ],
      "ans": "reflect sunlight (instead of absorbing it).",
      "ok": [
       [
        [
         "reflect|reflects|reflecting"
        ]
       ]
      ],
      "ev": [
       1
      ],
      "why": "Since פירושו כאן כמו because, והוא מתחיל את הסיבה."
     },
     {
      "t": "open",
      "p": 8,
      "w": 3,
      "q": "Give ONE disadvantage of the white paint.",
      "ins": "COMPLETE THE SENTENCE.",
      "leads": [
       "It"
      ],
      "ans": "gets dirty. / must be renewed every few years.",
      "ok": [
       [
        [
         "dirty"
        ]
       ],
       [
        [
         "renewed|renew|again|replaced|repainted"
        ]
       ]
      ],
      "ev": [
       5
      ],
      "why": "אחרי המילה disadvantage באות נקודתיים, ואז התשובה. מספיק לכתוב חלק אחד."
     },
     {
      "t": "mc",
      "p": 8,
      "w": 4,
      "q": "In paragraph IV, the writer refers to “the same goal.” What is that goal?",
      "o": [
       "To plant more trees.",
       "To repair pipes and cables.",
       "To save money.",
       "To make the city cooler."
      ],
      "a": [
       3
      ],
      "tr": [
       "T",
       "T",
       "N",
       ""
      ],
      "ev": [
       0,
       1
      ],
      "why": "another way פירושו עוד דרך, כמו הצבע הלבן בפסקה הקודמת. שתי הדרכים מקררות את העיר."
     },
     {
      "t": "open2",
      "p": 14,
      "w": 4,
      "q": "Why is it complicated to plant trees in a city? Give TWO answers.",
      "ins": "COMPLETE THE SENTENCE.",
      "leads": [
       "There are",
       "A young tree needs"
      ],
      "ans": [
       "pipes and cables under the ground.",
       "about fifteen years to grow (big enough)."
      ],
      "ok": [
       [
        [
         [
          "pipe|pipes|cable|cables"
         ]
        ]
       ],
       [
        [
         [
          "fifteen|15|years|time"
         ]
        ]
       ]
      ],
      "ev": [
       3
      ],
      "why": "אחרי המילה complicated בא משפט עם שתי סיבות, והמילה and ביניהן."
     },
     {
      "t": "open",
      "p": 8,
      "w": 5,
      "q": "Where should cities begin, according to the experts?",
      "ins": "COMPLETE THE ANSWER.",
      "leads": [
       "In the neighborhoods that"
      ],
      "ans": "suffer most.",
      "ok": [
       [
        [
         "suffer|suffers|suffering|hottest|poor"
        ]
       ]
      ],
      "ev": [
       2
      ],
      "why": "begin ו־neighborhoods מופיעים באותו משפט. ממשיכים אותו."
     }
    ]
   }
  ],
  "vocab": [
   {
    "t": "match",
    "p": 6,
    "items": [
     "to obey",
     "to rush",
     "to recover",
     "to decorate",
     "to accompany",
     "to lack"
    ],
    "defs": [
     [
      "to do what a rule or a person tells you to do",
      1
     ],
     [
      "to become healthy again after an illness",
      3
     ],
     [
      "to go somewhere together with another person",
      5
     ]
    ],
    "he": [
     "לציית",
     "למהר",
     "להחלים",
     "לקשט",
     "ללוות",
     "להיות חסר"
    ]
   },
   {
    "t": "match",
    "p": 6,
    "items": [
     "ceremony",
     "stranger",
     "colleague",
     "receipt",
     "destination",
     "majority"
    ],
    "defs": [
     [
      "a paper that shows what you have paid for",
      4
     ],
     [
      "more than half of a group",
      6
     ],
     [
      "a person you have never met before",
      2
     ]
    ],
    "he": [
     "טקס",
     "אדם זר",
     "עמית לעבודה",
     "קבלה",
     "יעד",
     "רוב"
    ]
   },
   {
    "t": "match",
    "p": 6,
    "items": [
     "ancient",
     "raw",
     "ambitious",
     "illegal",
     "external",
     "various"
    ],
    "defs": [
     [
      "against the law",
      4
     ],
     [
      "thousands of years old",
      1
     ],
     [
      "having a strong wish to succeed",
      3
     ]
    ],
    "he": [
     "עתיק",
     "לא מבושל, גולמי",
     "שאפתני",
     "לא חוקי",
     "חיצוני",
     "שונים, מגוונים"
    ]
   },
   {
    "t": "match",
    "p": 6,
    "items": [
     "barely",
     "roughly",
     "lately",
     "gently",
     "initially",
     "widely"
    ],
    "defs": [
     [
      "about, but not exactly",
      2
     ],
     [
      "in a soft and careful way",
      4
     ],
     [
      "in the beginning",
      5
     ]
    ],
    "he": [
     "בקושי",
     "בערך",
     "לאחרונה",
     "בעדינות",
     "בהתחלה",
     "באופן נרחב"
    ]
   },
   {
    "t": "match",
    "p": 6,
    "items": [
     "in advance",
     "give up",
     "keep in touch",
     "hand in",
     "quite a while",
     "take away"
    ],
    "defs": [
     [
      "to continue to write or talk to a friend who is far away",
      3
     ],
     [
      "to give your work to a teacher",
      4
     ],
     [
      "before something happens",
      1
     ]
    ],
    "he": [
     "מראש",
     "לוותר",
     "לשמור על קשר",
     "להגיש",
     "זמן רב למדי",
     "לקחת, להסיר"
    ]
   }
  ]
 },
 {
  "id": "e4",
  "paper": "E",
  "n": 4,
  "parts": [
   {
    "title": "I’ll Do It Tomorrow",
    "paras": [
     [
      "It was eleven o’clock at night, and Jonah Weiss had not written a single word.",
      "He had to hand in his history paper the next morning, although the teacher had given the class three weeks to prepare it.",
      "“I cleaned my room, I baked a cake and I even washed my father’s car,” he recalls.",
      "“I did everything except the paper.”",
      "Jonah’s behavior has a name: procrastination.",
      "It means putting off things that we have to do, even though we know that we will regret it later."
     ],
     [
      "Many people believe that procrastinators are simply lazy, but psychologists disagree.",
      "“Lazy people don’t care,” says Dr. Anita Shah.",
      "“Procrastinators care very much.",
      "That is exactly the problem.”",
      "According to Shah, we usually put off tasks that make us feel worried, bored or unsure of ourselves.",
      "When we do something else, the unpleasant feeling disappears.",
      "But the relief does not last.",
      "As the day of the test or the meeting gets closer, the stress returns, and it is stronger than before."
     ],
     [
      "Shah’s research shows that the habit can be harmful.",
      "In one study, she followed two hundred college students for an entire year.",
      "At the beginning of each semester, those who put off their work were more relaxed than the others.",
      "By the end, however, they had lower grades, slept badly and were ill more often.",
      "Surprisingly, most of them had planned to start early.",
      "“They had good intentions,” says Shah.",
      "“What they didn’t have was a good method.”"
     ],
     [
      "What can procrastinators do?",
      "Shah recommends dividing a large task into very small parts.",
      "“Don’t tell yourself to write a paper,” she says.",
      "“Tell yourself to open the computer and write one bad sentence.”",
      "Once people have begun, they usually find it easier to continue.",
      "She also suggests leaving the phone in another room, since every message is an excuse to stop.",
      "Finally, she advises people not to be angry with themselves, because anger only makes the task more unpleasant."
     ],
     [
      "Not everyone considers procrastination a problem.",
      "Some artists claim that their best ideas come to them when they are avoiding work.",
      "Shah accepts that a break can be useful, but she points out that a real break has a beginning and an end.",
      "As for Jonah, he finished his history paper at four in the morning and received a low grade.",
      "For his next paper, he tried Shah’s method and finished it two days early.",
      "“The strange thing is that it took less time than cleaning my room,” he says."
     ]
    ],
    "gloss": [
     [
      "procrastination",
      "דחיינות"
     ],
     [
      "putting off",
      "לדחות"
     ],
     [
      "relief",
      "הקלה"
     ],
     [
      "intentions",
      "כוונות"
     ],
     [
      "method",
      "שיטה"
     ],
     [
      "excuse",
      "תירוץ"
     ],
     [
      "claim",
      "טוענים"
     ]
    ],
    "qs": [
     {
      "t": "mc",
      "p": 8,
      "w": 1,
      "q": "Why did Jonah clean his room and bake a cake?",
      "o": [
       "His father asked him to help.",
       "He had already finished his paper.",
       "He did not want to work on his paper.",
       "The teacher gave him more time."
      ],
      "a": [
       2
      ],
      "tr": [
       "T",
       "O",
       "",
       "O"
      ],
      "ev": [
       3
      ],
      "why": "except פירושו חוץ מ. הוא עשה הכול כדי לא לכתוב את העבודה."
     },
     {
      "t": "mc",
      "p": 8,
      "w": 2,
      "q": "What does Dr. Shah say about procrastinators?",
      "o": [
       "They are lazy.",
       "Their tasks are important to them.",
       "They enjoy stress.",
       "They do not like other people."
      ],
      "a": [
       1
      ],
      "tr": [
       "O",
       "",
       "N",
       "N"
      ],
      "ev": [
       2
      ],
      "why": "care very much: אכפת להם מאוד, כלומר המשימות חשובות להם. Shah אומרת שהם לא עצלנים."
     },
     {
      "t": "open",
      "p": 8,
      "w": 2,
      "q": "According to Shah, what kind of tasks do we usually put off?",
      "ins": "COMPLETE THE ANSWER.",
      "leads": [
       "Tasks that make us feel"
      ],
      "ans": "worried, bored or unsure of ourselves.",
      "ok": [
       [
        [
         "worried|bored|unsure|bad|unpleasant"
        ]
       ]
      ],
      "ev": [
       4
      ],
      "why": "ההתחלה מופיעה בטקסט מילה במילה. ממשיכים משם."
     },
     {
      "t": "two",
      "p": 14,
      "w": 3,
      "q": "What do we learn about the students who put off their work? Tick TWO correct answers.",
      "o": [
       "They were relaxed at the beginning of the semester.",
       "They got higher grades than the others.",
       "They had planned to start late.",
       "They left college after a year.",
       "They were ill more often than the others.",
       "They used a good method."
      ],
      "a": [
       0,
       4
      ],
      "tr": [
       "",
       "O",
       "O",
       "T",
       "",
       "O"
      ],
      "ev": [
       2,
       3
      ],
      "why": "however מפריד בין ההתחלה (רגועים) לסוף (ציונים נמוכים, שינה רעה, יותר מחלות)."
     },
     {
      "t": "open",
      "p": 8,
      "w": 4,
      "q": "What does Shah recommend doing with a large task?",
      "ins": "COMPLETE THE SENTENCE.",
      "leads": [
       "She recommends"
      ],
      "ans": "dividing it into (very) small parts.",
      "ok": [
       [
        [
         "divide|dividing|small|parts|smaller|start|starting|sentence"
        ]
       ]
      ],
      "ev": [
       1
      ],
      "why": "אחרי recommends הפועל מקבל ing, כמו בטקסט."
     },
     {
      "t": "open",
      "p": 8,
      "w": 4,
      "q": "Why is it a good idea to leave the phone in another room?",
      "ins": "COMPLETE THE ANSWER.",
      "leads": [
       "Because every message is"
      ],
      "ans": "an excuse to stop.",
      "ok": [
       [
        [
         "excuse|stop"
        ]
       ]
      ],
      "ev": [
       5
      ],
      "why": "since פירושו כאן כמו because. ממשיכים את המשפט."
     },
     {
      "t": "mc",
      "p": 8,
      "w": 5,
      "q": "According to Shah, what is true about a real break?",
      "o": [
       "It is never useful.",
       "It gives artists new ideas.",
       "It should be early in the morning.",
       "It does not continue forever."
      ],
      "a": [
       3
      ],
      "tr": [
       "O",
       "T",
       "T",
       ""
      ],
      "ev": [
       2
      ],
      "why": "a beginning and an end: להפסקה אמיתית יש סוף. על הרעיונות מדברים האמנים, לא Shah."
     },
     {
      "t": "open",
      "p": 8,
      "w": 5,
      "q": "What happened when Jonah tried Shah’s method?",
      "ins": "COMPLETE THE SENTENCE.",
      "leads": [
       "He finished his paper"
      ],
      "ans": "two days early.",
      "ok": [
       [
        [
         "early|earlier|before|less|faster"
        ]
       ]
      ],
      "ev": [
       4
      ],
      "why": "יש שתי עבודות בפסקה. מחפשים את זו שאחרי next paper."
     }
    ]
   }
  ],
  "vocab": [
   {
    "t": "match",
    "p": 6,
    "items": [
     "to regret",
     "to contact",
     "to annoy",
     "to cure",
     "to intend",
     "to perform"
    ],
    "defs": [
     [
      "to make a sick person healthy",
      4
     ],
     [
      "to feel sorry about something you have done",
      1
     ],
     [
      "to call or write to someone",
      2
     ]
    ],
    "he": [
     "להתחרט",
     "ליצור קשר",
     "להרגיז",
     "לרפא",
     "להתכוון",
     "להופיע, לבצע"
    ]
   },
   {
    "t": "match",
    "p": 6,
    "items": [
     "fortune",
     "leisure",
     "remark",
     "facility",
     "range",
     "conference"
    ],
    "defs": [
     [
      "something that a person says about a subject",
      3
     ],
     [
      "a very large sum of money",
      1
     ],
     [
      "a large meeting where people discuss a subject",
      6
     ]
    ],
    "he": [
     "הון",
     "פנאי",
     "הערה",
     "מתקן",
     "טווח, מגוון",
     "כנס"
    ]
   },
   {
    "t": "match",
    "p": 6,
    "items": [
     "unemployed",
     "unique",
     "complex",
     "conscious",
     "opposite",
     "adequate"
    ],
    "defs": [
     [
      "not having a job",
      1
     ],
     [
      "different from everything else in the world",
      2
     ],
     [
      "difficult to understand because it has many parts",
      3
     ]
    ],
    "he": [
     "מובטל",
     "ייחודי",
     "מורכב",
     "מודע, בהכרה",
     "הפוך, מנוגד",
     "מספיק, הולם"
    ]
   },
   {
    "t": "match",
    "p": 6,
    "items": [
     "formerly",
     "urgently",
     "regularly",
     "absolutely",
     "potentially",
     "generally"
    ],
    "defs": [
     [
      "without waiting, because it is very important",
      2
     ],
     [
      "in the past, but not now",
      1
     ],
     [
      "again and again, for example every week",
      3
     ]
    ],
    "he": [
     "בעבר",
     "בדחיפות",
     "באופן קבוע",
     "לגמרי",
     "באופן פוטנציאלי",
     "בדרך כלל"
    ]
   },
   {
    "t": "match",
    "p": 6,
    "items": [
     "get used to",
     "make up your mind",
     "use up",
     "hold up",
     "set up",
     "try on"
    ],
    "defs": [
     [
      "to choose what to do after thinking about it",
      2
     ],
     [
      "to make somebody late",
      4
     ],
     [
      "to put on clothes to see if they are the right size",
      6
     ]
    ],
    "he": [
     "להתרגל ל",
     "להחליט",
     "לגמור (מלאי)",
     "לעכב",
     "להקים",
     "למדוד (בגד)"
    ]
   }
  ]
 },
 {
  "id": "g3",
  "paper": "G",
  "n": 3,
  "parts": [
   {
    "title": "The Right to Switch Off",
    "paras": [
     [
      "At half past eight in the evening, Clara Dubois was reading her son a bedtime story when her phone buzzed.",
      "It was a message from her manager, and it ended with the word “urgent.”",
      "“I answered it, of course,” says Dubois, who works for an advertising agency.",
      "“When I looked up, my son had fallen asleep without hearing the end of the story.”",
      "The matter, it turned out, could easily have waited until the morning."
     ],
     [
      "Such moments have become part of everyday life.",
      "Smartphones and laptops allow employees to work from almost anywhere, and many of them appreciate this freedom.",
      "Parents, for example, can leave early to pick up their children and complete a report after dinner.",
      "But the same technology has erased the line between working hours and private time.",
      "Many employees check their work messages even on vacation, mostly because they are afraid of seeming less committed than their colleagues."
     ],
     [
      "Health experts are concerned.",
      "“The brain needs real breaks in order to recover,” says psychologist Dr. Martin Keller.",
      "“It isn’t only the time spent answering a message that matters.",
      "Merely expecting one keeps people tense.”",
      "His research indicates that employees who are constantly available sleep less, make more mistakes and are more likely to leave their jobs.",
      "Companies that demand immediate answers may therefore be harming themselves."
     ],
     [
      "In response, several countries have introduced laws that give employees “the right to disconnect.”",
      "The details vary.",
      "In some places, large companies must reach an agreement with their workers about when messages may be sent.",
      "In others, managers are simply forbidden to contact employees after working hours, except in an emergency.",
      "Supporters hope that these laws will change not only behavior but also expectations, so that nobody will feel guilty about turning off a phone."
     ],
     [
      "Critics, however, doubt that a single rule can suit everyone.",
      "“Our clients live in different time zones,” says Henrik Dahl, the owner of a small software company.",
      "“If nobody is allowed to answer them in the evening, they will find another company.”",
      "Some employees object as well.",
      "They prefer to take a long break in the afternoon and work at night, and they fear that strict laws would take away this flexibility.",
      "Furthermore, such laws are difficult to enforce, because workers rarely complain about their own managers."
     ],
     [
      "Dubois’s agency has found a compromise.",
      "Employees may write messages whenever they like, but the computer system delivers those sent in the evening only at eight the next morning.",
      "Anything truly urgent requires a phone call.",
      "During the first month, Dubois expected her phone to ring every evening.",
      "It rang twice.",
      "“We discovered that almost nothing is urgent,” she says.",
      "“And I discovered how the story ends.”"
     ]
    ],
    "gloss": [
     [
      "buzzed",
      "רטט, זמזם"
     ],
     [
      "urgent",
      "דחוף"
     ],
     [
      "advertising agency",
      "משרד פרסום"
     ],
     [
      "appreciate",
      "מעריכים"
     ],
     [
      "erased",
      "מחקה"
     ],
     [
      "committed",
      "מחויבים"
     ],
     [
      "Merely",
      "רק, עצם ה..."
     ],
     [
      "tense",
      "מתוחים"
     ],
     [
      "constantly available",
      "זמינים כל הזמן"
     ],
     [
      "vary",
      "משתנים, שונים זה מזה"
     ],
     [
      "forbidden",
      "אסור להם"
     ],
     [
      "guilty",
      "אשם"
     ],
     [
      "suit",
      "להתאים ל..."
     ],
     [
      "object",
      "מתנגדים"
     ],
     [
      "enforce",
      "לאכוף"
     ],
     [
      "compromise",
      "פשרה"
     ],
     [
      "delivers",
      "מעבירה"
     ]
    ],
    "qs": [
     {
      "t": "mc",
      "p": 6,
      "w": 1,
      "q": "What do we understand about the message that Dubois received?",
      "o": [
       "It was about her son.",
       "She decided not to answer it.",
       "It was not really urgent.",
       "It arrived early in the morning."
      ],
      "a": [
       2
      ],
      "tr": [
       "T",
       "O",
       "",
       "T"
      ],
      "ev": [
       4
      ],
      "why": "“Could easily have waited until the morning” means that it was not urgent, although the manager used that word."
     },
     {
      "t": "open",
      "p": 7,
      "w": 2,
      "q": "Give ONE example of how technology helps working parents.",
      "ins": "COMPLETE THE SENTENCE.",
      "leads": [
       "They can"
      ],
      "ans": "leave early to pick up their children. / complete a report after dinner.",
      "ok": [
       [
        [
         "leave|pick|early"
        ]
       ],
       [
        [
         "report|dinner"
        ]
       ],
       [
        [
         "anywhere"
        ]
       ]
      ],
      "ev": [
       2
      ],
      "why": "Look for “Parents, for example”. There are two correct answers in the sentence. Write only one."
     },
     {
      "t": "open",
      "p": 8,
      "w": 2,
      "q": "Why do many employees check their work messages on vacation?",
      "ins": "COMPLETE THE ANSWER.",
      "leads": [
       "Because they are afraid of"
      ],
      "ans": "seeming less committed than their colleagues.",
      "ok": [
       [
        [
         "seem|seeming|less|committed|look|looking"
        ]
       ]
      ],
      "ev": [
       4
      ],
      "why": "The words “because they are afraid of” are in the text. Continue from there."
     },
     {
      "t": "two",
      "p": 10,
      "w": 3,
      "q": "What do we learn about employees who are always available? Tick TWO correct answers.",
      "o": [
       "They earn more money.",
       "They sleep less than others.",
       "They make fewer mistakes.",
       "Their brains recover quickly.",
       "They may decide to leave their jobs.",
       "They feel relaxed when they expect a message."
      ],
      "a": [
       1,
       4
      ],
      "tr": [
       "N",
       "",
       "O",
       "O",
       "",
       "O"
      ],
      "ev": [
       4
      ],
      "why": "“More likely to leave their jobs” = may decide to leave. The text says more mistakes, not fewer."
     },
     {
      "t": "mc",
      "p": 6,
      "w": 4,
      "q": "What does paragraph IV describe?",
      "o": [
       "Different ways to protect employees’ free time.",
       "Why managers send messages in an emergency.",
       "How large companies choose their workers.",
       "Why employees feel guilty at work."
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
       0,
       1
      ],
      "why": "“The details vary” tells you that the paragraph shows different laws with one purpose: free time without messages."
     },
     {
      "t": "open",
      "p": 8,
      "w": 5,
      "q": "According to Dahl, what will his clients do if nobody answers them in the evening?",
      "ins": "COMPLETE THE ANSWER.",
      "leads": [
       "They will"
      ],
      "ans": "find another company.",
      "ok": [
       [
        [
         "another|other|different|leave"
        ]
       ]
      ],
      "ev": [
       2
      ],
      "why": "The sentence begins with “If nobody”. The result comes after “they will”."
     },
     {
      "t": "open",
      "p": 8,
      "w": 5,
      "q": "Why is it difficult to enforce the laws?",
      "ins": "COMPLETE THE ANSWER.",
      "leads": [
       "Because workers"
      ],
      "ans": "rarely complain about their (own) managers.",
      "ok": [
       [
        [
         "complain|complaining"
        ]
       ]
      ],
      "ev": [
       5
      ],
      "why": "“Rarely” means almost never. Copy the words after “because workers”."
     },
     {
      "t": "open",
      "p": 7,
      "w": 6,
      "q": "When does the computer system deliver messages that are sent in the evening?",
      "ins": "ANSWER THE QUESTION.",
      "leads": [
       ""
      ],
      "ans": "At eight the next morning.",
      "ok": [
       [
        [
         "eight|8|morning"
        ]
       ]
      ],
      "ev": [
       1
      ],
      "why": "“Those sent in the evening” are the messages in the question. The question asks when, so look for a time."
     }
    ]
   }
  ],
  "writing": {
   "min": 120,
   "max": 140,
   "pts": 40,
   "topic": "Some people would like to work from home, and others prefer to work in an office. What is your opinion? Give reasons and examples to explain it.",
   "yes": [
    "You save time and money on travel.",
    "You can plan your own day.",
    "Parents can be near their children."
   ],
   "no": [
    "You meet people and learn from them.",
    "It is easier to separate work and home.",
    "There are fewer distractions."
   ],
   "sides": [
    "For working from home",
    "For working in an office"
   ],
   "model": "In my opinion, it is better to work in an office than at home. First of all, people learn a lot from the workers around them. For example, when my sister started her first job, she asked her colleagues questions every day, and they were happy to help. In addition, an office separates work from private life. When people leave the building, they can forget about work and rest. However, some people say that working from home saves time because there is no need to travel. This is true, but many of them feel lonely and work until late at night. In conclusion, although working from home is comfortable, I would like to work in a place where I can meet people, share ideas and make new friends."
  }
 },
 {
  "id": "g4",
  "paper": "G",
  "n": 4,
  "parts": [
   {
    "title": "The Return of the Wolf",
    "paras": [
     [
      "For nearly a century, nobody in the Arden Mountains had heard a wolf howl.",
      "Hunters had killed the last one in the 1920s, and most people considered this a victory over a dangerous enemy.",
      "Then, eleven years ago, a forest ranger noticed unusual tracks in the snow.",
      "Wolves had crossed the border from a neighboring country, and they had come to stay.",
      "Today, about ninety of them live in the region."
     ],
     [
      "Ecologists were delighted.",
      "Without wolves, the number of deer in the mountains had grown out of control.",
      "The deer ate the young trees, so the forest could not renew itself, and many birds lost their homes.",
      "“A large predator keeps the whole system in balance,” explains ecologist Ingrid Sol.",
      "“The deer no longer stay in one place for long, and this gives the plants a chance to recover.”",
      "In some valleys, young trees are growing for the first time in decades."
     ],
     [
      "For local farmers, however, the wolves are anything but good news.",
      "Last year alone, they killed more than four hundred sheep.",
      "Tomas Riva, whose family has raised sheep for five generations, lost thirty in a single night.",
      "“People in the city love wolves because they only see them on television,” he says.",
      "The government compensates farmers for every animal that is killed, but first they must prove that a wolf was responsible.",
      "This can take months."
     ],
     [
      "The authorities have therefore begun to invest in prevention.",
      "Farmers can receive money for electric fences and for specially trained dogs, which live with the sheep and defend them.",
      "The results are promising: on farms that use both methods, the number of attacks has fallen by half.",
      "Nevertheless, many farmers hesitate to join the program.",
      "The dogs must be fed and trained throughout the year, and they sometimes frighten hikers."
     ],
     [
      "Tourism, meanwhile, has brought an unexpected benefit.",
      "Thousands of people now visit the region in the hope of seeing a wolf or at least hearing one.",
      "Few of them succeed, since wolves avoid humans whenever possible, but hotels are busy even in winter.",
      "Some farmers have started to rent out rooms.",
      "Others feel that the profits go to the wrong people.",
      "“The hotels get the tourists, and we get the wolves,” says Riva."
     ],
     [
      "Should the number of wolves be limited?",
      "The farmers’ organization has demanded permission to shoot some of them.",
      "Sol is opposed to the idea.",
      "She argues that when hunters kill the leaders of a group, the younger wolves separate and attack sheep even more often, because sheep are easier to catch than deer.",
      "The government has promised to decide by the end of the year.",
      "Whatever it decides, both sides agree on one point: the wolves will not leave by themselves, so people will have to learn to live with them."
     ]
    ],
    "gloss": [
     [
      "howl",
      "מיילל"
     ],
     [
      "tracks",
      "עקבות"
     ],
     [
      "border",
      "גבול"
     ],
     [
      "deer",
      "איילים"
     ],
     [
      "renew itself",
      "להתחדש"
     ],
     [
      "predator",
      "טורף"
     ],
     [
      "balance",
      "איזון"
     ],
     [
      "valleys",
      "עמקים"
     ],
     [
      "anything but",
      "ממש לא"
     ],
     [
      "raised",
      "גידלה"
     ],
     [
      "compensates",
      "מפצה"
     ],
     [
      "prove",
      "להוכיח"
     ],
     [
      "prevention",
      "מניעה"
     ],
     [
      "fences",
      "גדרות"
     ],
     [
      "hesitate",
      "מהססים"
     ],
     [
      "profits",
      "רווחים"
     ],
     [
      "permission",
      "אישור"
     ],
     [
      "opposed to",
      "מתנגדת ל..."
     ]
    ],
    "qs": [
     {
      "t": "mc",
      "p": 6,
      "w": 1,
      "q": "What do we learn from paragraph I?",
      "o": [
       "Why hunters came to the Arden Mountains.",
       "How wolves returned to the Arden Mountains.",
       "How many wolves were killed in the 1920s.",
       "Why the wolves left the neighboring country."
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
       3
      ],
      "why": "The paragraph tells how the wolves came back: they crossed the border. It doesn’t say why they left the other country."
     },
     {
      "t": "open",
      "p": 8,
      "w": 2,
      "q": "Why couldn’t the forest renew itself when there were no wolves?",
      "ins": "COMPLETE THE ANSWER.",
      "leads": [
       "Because the deer"
      ],
      "ans": "ate the young trees.",
      "ok": [
       [
        [
         "ate|eat|eating|eaten"
        ]
       ]
      ],
      "ev": [
       2
      ],
      "why": "“So” connects the reason (the deer ate the trees) to the result."
     },
     {
      "t": "open",
      "p": 7,
      "w": 3,
      "q": "What must farmers prove before the government pays them?",
      "ins": "COMPLETE THE SENTENCE.",
      "leads": [
       "They must prove that"
      ],
      "ans": "a wolf was responsible (killed the animal).",
      "ok": [
       [
        [
         "wolf|wolves"
        ]
       ]
      ],
      "ev": [
       4
      ],
      "why": "“Compensates” means pays for the damage. Continue the words “they must prove that”."
     },
     {
      "t": "two",
      "p": 10,
      "w": 4,
      "q": "What do we learn about the program from paragraph IV? Tick TWO correct answers.",
      "o": [
       "All the farmers have joined it.",
       "It teaches hikers to protect sheep.",
       "It helps farmers pay for fences and dogs.",
       "It works only in the winter.",
       "The dogs in it live in the hikers’ homes.",
       "It has reduced the number of attacks."
      ],
      "a": [
       2,
       5
      ],
      "tr": [
       "O",
       "T",
       "",
       "O",
       "O",
       ""
      ],
      "ev": [
       1,
       2
      ],
      "why": "“Has fallen by half” = there are fewer attacks. Many farmers hesitate, so not all of them have joined."
     },
     {
      "t": "open",
      "p": 8,
      "w": 5,
      "q": "Why do only a few tourists see a wolf?",
      "ins": "COMPLETE THE ANSWER.",
      "leads": [
       "Because wolves"
      ],
      "ans": "avoid humans (whenever possible).",
      "ok": [
       [
        [
         "avoid|avoiding|hide|away"
        ]
       ]
      ],
      "ev": [
       2
      ],
      "why": "“Since” here means because."
     },
     {
      "t": "mc",
      "p": 6,
      "w": 5,
      "q": "What does Riva mean when he says, “The hotels get the tourists, and we get the wolves”?",
      "o": [
       "Tourists should stay on farms.",
       "The hotels should help to feed the wolves.",
       "The wolves have moved away from the hotels.",
       "The hotels earn money, but the farmers have the problems."
      ],
      "a": [
       3
      ],
      "tr": [
       "T",
       "N",
       "T",
       ""
      ],
      "ev": [
       4
      ],
      "why": "The sentence before his words explains them: the profits (money) go to the wrong people."
     },
     {
      "t": "open",
      "p": 8,
      "w": 6,
      "q": "According to Sol, why do the younger wolves attack sheep?",
      "ins": "COMPLETE THE ANSWER.",
      "leads": [
       "Because sheep are"
      ],
      "ans": "easier to catch than deer.",
      "ok": [
       [
        [
         "easy|easier"
        ]
       ]
      ],
      "ev": [
       3
      ],
      "why": "The beginning of the answer is in the text. Continue from “because sheep are”."
     },
     {
      "t": "open",
      "p": 7,
      "w": 6,
      "q": "What will people have to do, according to both sides?",
      "ins": "COMPLETE THE ANSWER.",
      "leads": [
       "They will have to"
      ],
      "ans": "learn to live with the wolves.",
      "ok": [
       [
        [
         "learn|live"
        ]
       ]
      ],
      "ev": [
       5
      ],
      "why": "“Both sides agree on one point” shows you the sentence. “Them” = the wolves."
     }
    ]
   }
  ],
  "writing": {
   "min": 120,
   "max": 140,
   "pts": 40,
   "topic": "Some people think that wild animals should not be kept in zoos. What is your opinion? Give reasons and examples to explain it.",
   "yes": [
    "Animals need a lot of space.",
    "They cannot hunt or live naturally.",
    "We can watch them in films."
   ],
   "no": [
    "Zoos protect animals that are in danger.",
    "Children learn about nature.",
    "Animals get food and medical care."
   ],
   "sides": [
    "Against zoos",
    "For zoos"
   ],
   "model": "In my opinion, wild animals should not be kept in zoos. First of all, these animals need a lot of space. For example, when I visited a zoo last year, I saw a tiger that walked in a small circle again and again. It looked bored and unhappy. In addition, animals in a zoo cannot behave naturally, because they do not have to hunt or look for a home. However, some people say that zoos protect animals that are in danger. This is a good reason, but we can protect them in large nature reserves, where they are almost free. In conclusion, I believe that people can learn about wild animals from good films, and that the animals themselves should live in nature, where they belong."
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
const TIMES = {"a1-t1p3": [0.15, 6.05, 8.8, 12.17], "a1-t2p1": [2.78, 7.58, 11.9, 15.23], "a2-t1p1": [2.66, 7.26, 9.56, 11.43, 17.14], "a2-t2p2": [0.15, 2.09, 6.43, 11.08, 15.42], "c1-t1p2": [0.15, 3.47, 6.92, 12.1, 15.7, 17.68, 21.58, 23.86], "c2-t1p2": [0.15, 5.33, 8.54, 14.13, 17.96], "e1-t1p2": [0.15, 10.0, 12.02, 14.83, 20.31, 25.06], "e2-t1p4": [0.15, 3.86, 9.5, 16.07, 19.39, 21.9, 30.09, 32.62], "g1-t1p2": [0.15, 2.13, 8.08, 10.54, 18.77, 20.71, 22.5, 26.16], "g1-t1p6": [0.15, 1.85, 6.52, 12.93, 19.73, 26.58, 30.16], "g2-t1p3": [0.15, 2.41, 13.34, 17.5, 23.53, 26.6], "a1-t1p1": [2.14, 5.62, 10.9, 14.27], "a1-t2p3": [0.15, 2.49, 6.62, 9.65, 15.38], "a2-t1p3": [0.15, 3.79, 8.18, 11.91, 14.61], "a2-t2p4": [0.15, 2.98, 5.69, 9.93, 12.76], "c1-t1p4": [0.15, 5.52, 8.97, 13.08, 18.26, 23.21], "c2-t1p4": [0.15, 4.86, 7.69, 12.68, 15.92, 20.33, 22.71], "e1-t1p4": [0.15, 3.02, 7.39, 13.0, 15.85, 22.59], "e2-t1p2": [0.15, 2.47, 8.08, 13.7, 19.86, 23.7], "g1-t1p4": [0.15, 2.88, 9.1, 15.17, 27.69], "g2-t1p1": [2.51, 4.04, 5.85, 11.11, 12.49, 20.87], "g2-t1p5": [0.15, 2.92, 10.49, 17.95], "a1-t1p2": [0.15, 3.52, 7.76, 12.57, 15.57], "a1-t2p4": [0.15, 2.6, 7.01, 10.42, 14.57], "a2-t1p4": [0.15, 4.18, 7.97, 12.19], "a2-t2p1": [2.49, 5.57, 8.83, 11.66], "c1-t1p1": [2.64, 8.07, 11.05, 15.31, 21.52], "c2-t1p1": [2.66, 7.11, 11.44, 15.16, 20.02, 23.66], "e1-t1p1": [2.17, 6.47, 12.78, 16.74, 20.88], "e1-t1p5": [0.15, 5.16, 12.98, 19.48, 23.51], "e2-t1p3": [0.15, 5.09, 9.53, 11.93, 18.16, 23.1], "g1-t1p1": [2.4, 10.97, 14.29, 16.78, 26.27], "g1-t1p5": [0.15, 3.22, 7.73, 15.88], "g2-t1p2": [0.15, 6.46, 13.26, 17.99, 24.85, 31.57], "g2-t1p6": [0.15, 2.98, 8.35, 15.71, 23.38, 25.77, 27.0], "a1-t1p4": [0.15, 4.33, 8.37, 11.38], "a1-t2p2": [0.15, 4.62, 8.48, 11.14, 14.7], "a2-t1p2": [0.15, 2.0, 4.85, 9.9, 13.27, 17.21], "a2-t2p3": [0.15, 3.24, 7.14, 12.1, 14.89], "c1-t1p3": [0.15, 4.24, 8.08, 11.46, 15.81, 20.3, 25.53], "c2-t1p3": [0.15, 4.03, 8.37, 12.08, 16.96, 21.09, 27.98], "e1-t1p3": [0.15, 3.96, 11.1, 15.05, 20.74, 22.99, 29.22], "e2-t1p1": [2.64, 8.73, 14.25, 16.14, 19.4], "e2-t1p5": [0.15, 4.11, 7.54, 11.7, 15.3, 18.62], "g1-t1p3": [0.15, 5.16, 10.93, 15.26, 19.95], "g2-t1p4": [0.15, 4.86, 11.87, 20.12], "a3-t1p1": [2.32, 5.21, 11.48, 16.78], "a3-t1p2": [0.15, 2.26, 5.28, 9.14, 11.84, 15.23], "a3-t1p3": [0.15, 5.07, 9.72, 13.6], "a3-t1p4": [0.15, 4.2, 6.5, 8.82, 12.57, 15.8], "a3-t2p1": [2.42, 7.24, 10.33, 15.06, 17.1], "a3-t2p2": [0.15, 3.69, 8.52, 11.27, 14.57], "a3-t2p3": [0.15, 4.48, 6.8, 9.71, 13.53], "a3-t2p4": [0.15, 5.56, 10.08, 12.19, 15.72], "a4-t1p1": [2.23, 5.66, 9.47, 12.88, 16.86], "a4-t1p2": [0.15, 3.71, 6.77, 10.59, 14.72], "a4-t1p3": [0.15, 2.66, 6.05, 8.82, 13.36, 18.24], "a4-t1p4": [0.15, 3.47, 8.42, 11.4, 13.4, 15.72, 18.7], "a4-t2p1": [2.27, 3.7, 8.81, 12.62, 14.8, 18.08], "a4-t2p2": [0.15, 3.62, 7.31, 10.42, 13.23], "a4-t2p3": [0.15, 3.45, 6.16, 9.78, 11.69, 14.42], "a4-t2p4": [0.15, 4.3, 8.54, 10.91, 13.57, 16.38], "c3-t1p1": [2.66, 7.05, 11.24, 14.59, 17.91, 22.02, 23.85], "c3-t1p2": [0.15, 1.72, 8.59, 12.0, 16.73, 20.84, 25.5], "c3-t1p3": [0.15, 4.3, 10.23, 12.25, 16.49, 23.97], "c3-t1p4": [0.15, 4.97, 11.45, 14.47, 17.26, 19.54, 22.97], "c4-t1p1": [2.46, 7.41, 11.58, 19.17, 24.48], "c4-t1p2": [0.15, 2.94, 7.33, 12.19, 18.16, 23.8], "c4-t1p3": [0.15, 3.43, 8.46, 14.73, 18.18, 22.63], "c4-t1p4": [0.15, 5.61, 10.81, 14.62, 18.11, 22.08], "e3-t1p1": [2.12, 9.5, 14.0, 16.49, 24.97, 30.96], "e3-t1p2": [0.15, 2.49, 5.69, 12.85, 16.92, 20.43, 23.48, 27.5], "e3-t1p3": [0.15, 6.2, 13.64, 17.88, 23.23, 26.26], "e3-t1p4": [0.15, 3.22, 10.46, 14.58, 21.95, 25.36], "e3-t1p5": [0.15, 3.24, 8.54, 13.23, 19.26, 21.93, 24.72], "e4-t1p1": [2.25, 7.05, 14.17, 19.73, 22.18, 25.76], "e4-t1p2": [0.15, 6.18, 9.82, 12.27, 14.51, 21.16, 25.06, 27.21], "e4-t1p3": [0.15, 3.45, 8.22, 13.87, 19.2, 22.78, 25.21], "e4-t1p4": [0.15, 2.34, 6.69, 9.8, 13.93, 18.17, 24.22], "e4-t1p5": [0.15, 3.84, 8.99, 15.43, 21.48, 26.21], "g3-t1p1": [2.36, 9.26, 13.57, 18.66, 23.48], "g3-t1p2": [0.15, 3.32, 10.7, 16.84, 22.64], "g3-t1p3": [0.15, 2.24, 8.2, 12.17, 15.0, 23.87], "g3-t1p4": [0.15, 6.33, 7.99, 15.05, 22.44], "g3-t1p5": [0.15, 4.09, 10.7, 15.81, 18.13, 26.3], "g3-t1p6": [0.15, 3.34, 12.38, 15.66, 20.25, 21.82, 25.36], "g4-t1p1": [2.34, 7.2, 15.83, 21.44, 26.32], "g4-t1p2": [0.15, 2.26, 6.94, 13.36, 19.31, 25.28], "g4-t1p3": [0.15, 4.48, 8.08, 14.79, 20.33, 28.05], "g4-t1p4": [0.15, 4.11, 11.77, 18.48, 22.36], "g4-t1p5": [0.15, 4.09, 10.12, 17.46, 20.29, 23.46], "g4-t1p6": [0.15, 2.43, 7.31, 9.58, 19.46, 23.27]};
