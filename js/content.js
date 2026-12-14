/* ==========================================================
   content.js - the Level 3 LC EOS question bank and scoring
   configuration. Generated from the EoS rows of the L3 tab in the
   shared sheet (LC_EOS_POC_Y1): wording, distractors and answer key
   are unchanged; only quote marks were tidied.
   The tasks in missions.js are a game layer over these items: every
   task returns the index of one of these options.
   ========================================================== */
window.CONTENT = {
  "schema": "ulipsu.eos-content.v1",
  "eosId": "EOS_L3_LC",
  "packageId": "EOS_L3_LC_v1.0.0",
  "title": "Level 3 · Language & Communication EOS",
  "level": 3,
  "theme": "LC",
  "themeName": "Language & Communication",
  "version": "1.0.0",
  "estimatedMinutes": 25,
  "showReview": true,
  "scoringConfig": {
    "weightsByThinkingLevel": {
      "Recall/Understand": 4,
      "Application": 6,
      "HOTS": 10
    },
    "maxPerIlm": 20,
    "maxRankPoints": 120,
    "bands": [
      {
        "minPercent": 85,
        "band": "Gold",
        "title": "Master Wordsmith",
        "cssClass": "band-gold"
      },
      {
        "minPercent": 70,
        "band": "Silver",
        "title": "Story Builder",
        "cssClass": "band-silver"
      },
      {
        "minPercent": 50,
        "band": "Bronze",
        "title": "Rising Communicator",
        "cssClass": "band-bronze"
      },
      {
        "minPercent": 0,
        "band": "Explorer",
        "title": "Curious Explorer",
        "cssClass": "band-explorer"
      }
    ]
  },
  "ilms": [
    {
      "code": "L3LC01",
      "name": "(Ad)ventures: Mastering the Art of Advertisement Writing"
    },
    {
      "code": "L3LC02",
      "name": "Press Play: Writing Winning News Articles"
    },
    {
      "code": "L3LC03",
      "name": "Review Beats: Writing Music Critiques Like a Pro"
    },
    {
      "code": "L3LC04",
      "name": "Pitch It Real Good: Crafting the Perfect Elevator Pitch"
    },
    {
      "code": "L3LC05",
      "name": "Talk the Talk: The Art of Interviewing"
    },
    {
      "code": "L3LC06",
      "name": "Say It Like You Mean It: Mastering Dialogue Writing"
    }
  ],
  "questions": [
    {
      "qid": "L3-LC-001",
      "number": 1,
      "ilmCode": "L3LC01",
      "ilmName": "(Ad)ventures: Mastering the Art of Advertisement Writing",
      "lo": "LC.L3.01.1",
      "bloom": "Understand",
      "thinkingLevel": "Recall/Understand",
      "difficulty": "Easy",
      "type": "mcq-single",
      "lockOptionOrder": false,
      "sourceType": "MCQ",
      "stem": "Why is storytelling an effective technique in print advertisements?",
      "options": [
        "It makes the brand’s message easier to recall and relate to.",
        "It allows the ad to present more information persuasively.",
        "It strengthens the credibility of the product’s claims."
      ],
      "correct": [
        0
      ]
    },
    {
      "qid": "L3-LC-002",
      "number": 2,
      "ilmCode": "L3LC01",
      "ilmName": "(Ad)ventures: Mastering the Art of Advertisement Writing",
      "lo": "LC.L3.01.2",
      "bloom": "Apply",
      "thinkingLevel": "Application",
      "difficulty": "Medium",
      "type": "mcq-single",
      "lockOptionOrder": false,
      "sourceType": "Drag & Drop",
      "stem": "Which option best completes this ad with aspirational language? ’Our shoes are built for those who _______.’",
      "options": [
        "want comfort and reliability in every step",
        "value style and refuse to compromise",
        "need footwear that lasts a long time"
      ],
      "correct": [
        1
      ]
    },
    {
      "qid": "L3-LC-003",
      "number": 3,
      "ilmCode": "L3LC01",
      "ilmName": "(Ad)ventures: Mastering the Art of Advertisement Writing",
      "lo": "LC.L3.01.3",
      "bloom": "Evaluate",
      "thinkingLevel": "HOTS",
      "difficulty": "Hard",
      "type": "mcq-single",
      "lockOptionOrder": false,
      "sourceType": "MCQ",
      "stem": "A shoe ad pairs an athlete with ’Push Your Limits. Run Beyond’. What can be added to make it more persuasive?",
      "options": [
        "A close-up image highlighting the shoe’s lightweight design",
        "A statistic showing how the shoe improves running performance",
        "A testimonial from a professional athlete who uses the shoe"
      ],
      "correct": [
        1
      ]
    },
    {
      "qid": "L3-LC-004",
      "number": 4,
      "ilmCode": "L3LC02",
      "ilmName": "Press Play: Writing Winning News Articles",
      "lo": "LC.L3.02.1",
      "bloom": "Understand",
      "thinkingLevel": "Recall/Understand",
      "difficulty": "Easy",
      "type": "true-false",
      "lockOptionOrder": true,
      "sourceType": "True/ False",
      "stem": "In news writing, the least important details are placed at the beginning of the article.",
      "options": [
        "TRUE",
        "FALSE"
      ],
      "correct": [
        1
      ]
    },
    {
      "qid": "L3-LC-005",
      "number": 5,
      "ilmCode": "L3LC02",
      "ilmName": "Press Play: Writing Winning News Articles",
      "lo": "LC.L3.02.2",
      "bloom": "Apply",
      "thinkingLevel": "Application",
      "difficulty": "Medium",
      "type": "mcq-single",
      "lockOptionOrder": false,
      "sourceType": "MCQ",
      "stem": "A student is writing a news article about a school fire. Which opening sentence best follows news writing conventions?",
      "options": [
        "Fires are dangerous events that can cause significant damage to public property.",
        "It was a terrifying afternoon when suddenly everything changed for our school.",
        "The fire broke out at 2 pm, injuring three students and damaging two classrooms."
      ],
      "correct": [
        2
      ]
    },
    {
      "qid": "L3-LC-006",
      "number": 6,
      "ilmCode": "L3LC02",
      "ilmName": "Press Play: Writing Winning News Articles",
      "lo": "LC.L3.02.3",
      "bloom": "Evaluate",
      "thinkingLevel": "HOTS",
      "difficulty": "Hard",
      "type": "mcq-single",
      "lockOptionOrder": false,
      "sourceType": "MCQ",
      "stem": "Your friend’s news article opens with a quote from a bystander before stating what happened. What is the key issue?",
      "options": [
        "The quote will make the article seem biased and unreliable.",
        "The article buries the most critical facts beneath supporting detail.",
        "The opening lacks the emotional impact needed to engage readers."
      ],
      "correct": [
        1
      ]
    },
    {
      "qid": "L3-LC-007",
      "number": 7,
      "ilmCode": "L3LC03",
      "ilmName": "Review Beats: Writing Music Critiques Like a Pro",
      "lo": "LC.L3.03.1",
      "bloom": "Understand",
      "thinkingLevel": "Recall/Understand",
      "difficulty": "Easy",
      "type": "mcq-single",
      "lockOptionOrder": false,
      "sourceType": "MCQ",
      "stem": "What is the primary purpose of using industry terminology in a music review?",
      "options": [
        "To explain technical details to the reader",
        "To show the writer’s knowledge of music",
        "To make the review sound more interesting"
      ],
      "correct": [
        0
      ]
    },
    {
      "qid": "L3-LC-008",
      "number": 8,
      "ilmCode": "L3LC03",
      "ilmName": "Review Beats: Writing Music Critiques Like a Pro",
      "lo": "LC.L3.03.2",
      "bloom": "Apply",
      "thinkingLevel": "Application",
      "difficulty": "Medium",
      "type": "mcq-single",
      "lockOptionOrder": false,
      "sourceType": "MCQ",
      "stem": "A reviewer describes a song as ’emotional and powerful’. Which revision best demonstrates performance analysis?",
      "options": [
        "The song’s slow tempo and minor key evoke a sense of loss.",
        "The song builds gradually, leaving listeners deeply moved.",
        "The vocalist’s falsettos and dynamic range carry the emotion."
      ],
      "correct": [
        2
      ]
    },
    {
      "qid": "L3-LC-009",
      "number": 9,
      "ilmCode": "L3LC03",
      "ilmName": "Review Beats: Writing Music Critiques Like a Pro",
      "lo": "LC.L3.03.3",
      "bloom": "Evaluate",
      "thinkingLevel": "HOTS",
      "difficulty": "Hard",
      "type": "mcq-single",
      "lockOptionOrder": false,
      "sourceType": "MCQ",
      "stem": "A music review praises a song’s lyrics but overlooks its production. What is the key limitation for a reader?",
      "options": [
        "It omits elements that shape the overall listening experience.",
        "It relies too heavily on subjective opinion over musical analysis.",
        "It lacks the structured format expected in a professional review."
      ],
      "correct": [
        0
      ]
    },
    {
      "qid": "L3-LC-010",
      "number": 10,
      "ilmCode": "L3LC04",
      "ilmName": "Pitch It Real Good: Crafting the Perfect Elevator Pitch",
      "lo": "LC.L3.04.1",
      "bloom": "Understand",
      "thinkingLevel": "Recall/Understand",
      "difficulty": "Easy",
      "type": "mcq-single",
      "lockOptionOrder": false,
      "sourceType": "MCQ",
      "stem": "What is the primary purpose of a value proposition in an elevator pitch?",
      "options": [
        "To summarise the speaker’s academic and professional background",
        "To convey what makes the speaker distinct and worth engaging with",
        "To outline the speaker’s long-term career goals and ambitions"
      ],
      "correct": [
        1
      ]
    },
    {
      "qid": "L3-LC-011",
      "number": 11,
      "ilmCode": "L3LC04",
      "ilmName": "Pitch It Real Good: Crafting the Perfect Elevator Pitch",
      "lo": "LC.L3.04.2",
      "bloom": "Apply",
      "thinkingLevel": "Application",
      "difficulty": "Medium",
      "type": "mcq-single",
      "lockOptionOrder": false,
      "sourceType": "MCQ",
      "stem": "A person ends their elevator pitch with ’I hope you’ll consider working with me’. What is the key weakness?",
      "options": [
        "The closing fails to establish a clear next step or call to action.",
        "The closing is too informal for a professional networking context.",
        "The closing centres on the speaker rather than the listener’s needs."
      ],
      "correct": [
        0
      ]
    },
    {
      "qid": "L3-LC-012",
      "number": 12,
      "ilmCode": "L3LC04",
      "ilmName": "Pitch It Real Good: Crafting the Perfect Elevator Pitch",
      "lo": "LC.L3.04.3",
      "bloom": "Evaluate",
      "thinkingLevel": "HOTS",
      "difficulty": "Hard",
      "type": "mcq-single",
      "lockOptionOrder": false,
      "sourceType": "MCQ",
      "stem": "A student delivers an elevator pitch confidently but uses the same version for a teacher and an investor. What is the likely impact?",
      "options": [
        "The pitch may lack the technical depth investors typically expect.",
        "The pitch may feel generic and fail to resonate with either audience.",
        "The pitch may come across as overly rehearsed and lacking authenticity."
      ],
      "correct": [
        1
      ]
    },
    {
      "qid": "L3-LC-013",
      "number": 13,
      "ilmCode": "L3LC05",
      "ilmName": "Talk the Talk: The Art of Interviewing",
      "lo": "LC.L3.05.1",
      "bloom": "Understand",
      "thinkingLevel": "Recall/Understand",
      "difficulty": "Easy",
      "type": "mcq-single",
      "lockOptionOrder": false,
      "sourceType": "MCQ",
      "stem": "What is the primary purpose of preparing follow-up questions before a podcast interview?",
      "options": [
        "To ensure the interviewer stays in control of the conversation",
        "To draw out more meaningful responses from the guest",
        "To ensure all planned topics are covered within the time"
      ],
      "correct": [
        1
      ]
    },
    {
      "qid": "L3-LC-014",
      "number": 14,
      "ilmCode": "L3LC05",
      "ilmName": "Talk the Talk: The Art of Interviewing",
      "lo": "LC.L3.05.2",
      "bloom": "Apply",
      "thinkingLevel": "Application",
      "difficulty": "Medium",
      "type": "mcq-single",
      "lockOptionOrder": false,
      "sourceType": "MCQ",
      "stem": "An interviewer notices their guest is giving brief, closed answers. What should they do?",
      "options": [
        "Rephrase the question using a more open and inviting tone",
        "Move on to the next question to maintain the interview’s pace",
        "Ask a direct follow-up question to clarify the guest’s response"
      ],
      "correct": [
        0
      ]
    },
    {
      "qid": "L3-LC-015",
      "number": 15,
      "ilmCode": "L3LC05",
      "ilmName": "Talk the Talk: The Art of Interviewing",
      "lo": "LC.L3.05.3",
      "bloom": "Evaluate",
      "thinkingLevel": "HOTS",
      "difficulty": "Hard",
      "type": "mcq-single",
      "lockOptionOrder": false,
      "sourceType": "MCQ",
      "stem": "A guest hesitates to share deeper insights during a podcast. What should the interviewer evaluate first?",
      "options": [
        "If the guest clearly understood the interview’s purpose",
        "If the setting made the guest feel comfortable enough",
        "If the questions invited detailed and open responses"
      ],
      "correct": [
        2
      ]
    },
    {
      "qid": "L3-LC-016",
      "number": 16,
      "ilmCode": "L3LC06",
      "ilmName": "Say It Like You Mean It: Mastering Dialogue Writing",
      "lo": "LC.L3.06.1",
      "bloom": "Understand",
      "thinkingLevel": "Recall/Understand",
      "difficulty": "Easy",
      "type": "mcq-single",
      "lockOptionOrder": false,
      "sourceType": "MCQ",
      "stem": "What is a primary function of dialogue in a narrative text?",
      "options": [
        "To reveal characters’ thoughts and intentions",
        "To describe the setting and its details",
        "To present the narrator’s views on events"
      ],
      "correct": [
        0
      ]
    },
    {
      "qid": "L3-LC-017",
      "number": 17,
      "ilmCode": "L3LC06",
      "ilmName": "Say It Like You Mean It: Mastering Dialogue Writing",
      "lo": "LC.L3.06.2",
      "bloom": "Apply",
      "thinkingLevel": "Application",
      "difficulty": "Medium",
      "type": "mcq-single",
      "lockOptionOrder": false,
      "sourceType": "MCQ",
      "stem": "Which sentence best demonstrates the ’show, don’t tell’ technique for nervousness?",
      "options": [
        "Aria felt nervous as she walked onto the stage.",
        "Aria’s hands trembled as she stepped into the spotlight.",
        "Aria did not want to be on stage as she felt insecure."
      ],
      "correct": [
        1
      ]
    },
    {
      "qid": "L3-LC-018",
      "number": 18,
      "ilmCode": "L3LC06",
      "ilmName": "Say It Like You Mean It: Mastering Dialogue Writing",
      "lo": "LC.L3.06.3",
      "bloom": "Evaluate",
      "thinkingLevel": "HOTS",
      "difficulty": "Hard",
      "type": "mcq-single",
      "lockOptionOrder": false,
      "sourceType": "MCQ",
      "stem": "A writer wants to build tension in a mystery. Which dialogue best achieves this?",
      "options": [
        "“Just leave it,” she said. “Some things are better left alone.”",
        "“I’m not sure,” he said slowly. “It could go either way, I think.”",
        "“We should hurry,” said Tom. “The others are already waiting.”"
      ],
      "correct": [
        0
      ]
    }
  ]
};
