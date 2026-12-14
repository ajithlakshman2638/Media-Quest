/* ==========================================================
   narration.js - every line Maya says, one clip id per line
   (same format as the sample, so VO Studio can read it).
   A recorded clip vo/<clip id>.mp3 plays if it exists; otherwise
   the browser voice reads the line. Question clips (L3-LC-...) read
   the question and what to do, never the options.
   ========================================================== */
(function () {
  'use strict';
  var NARRATION = window.NARRATION = {
    "open1": "Welcome to VoiceWorks Studio! I am Maya, the creative director. The city is getting ready for the Creative Voices Festival, but our media is still unfinished.",
    "open2": "Our festival needs messages that inform, persuade and inspire. Will you join us as a junior communication specialist?",
    "open3": "Complete three missions to get our media ready for the final broadcast. Each mission has six tasks, and each one you finish earns you a badge.",
    "ch1": "First stop, the Creative Newsroom. Alex and I need a persuasive shoe campaign, and news stories that people can trust.",
    "ch2": "Welcome to the Sound and Pitch Studio. Ryan needs insightful music reviews, and Sam needs pitches that win over mentors and sponsors.",
    "ch3": "This is the Final Broadcast studio. Tara is making a podcast and a mystery film. Her guest is very quiet, and the script needs more feeling.",
    "m1": "The campaign and the news package are ready! Here is your Creative Editor badge. The Sound and Pitch Studio is waiting for you.",
    "m2": "The reviews and pitches are prepared! Here is your Communication Strategist badge. Tara is calling us to the final studio.",
    "m3": "The podcast and the film are ready to go on air! Here is your Storytelling Expert badge. Come and join me at the closing ceremony.",
    "finale": "Every message has a purpose. Every word has an impact. You have explored how communication can inform, persuade, inspire and connect people. Thank you for completing every assignment!",
    "L3-LC-001": "Our new shoe advert tells a story. Why is storytelling an effective technique in print advertisements? Load the film reel with the best reason into the projector.",
    "L3-LC-002": "Our billboard is missing some words. Our shoes are built for those who, what? Which option best completes this ad with aspirational language? Lift one plank into the gap.",
    "L3-LC-003": "This shoe ad pairs an athlete with the words, Push Your Limits, Run Beyond. What can be added to make it more persuasive? Place one picture in the empty space on the ad.",
    "L3-LC-004": "Alex has three details for a news story about the festival. In news writing, where should each detail go? Sort all three into the beginning or the end of the article.",
    "L3-LC-005": "A student is writing a news article about a school fire. Which opening sentence best follows news writing conventions? Slide one plate into the printing press.",
    "L3-LC-006": "Your friend's news article opens with a quote from a bystander, before stating what happened. What is the key issue? Stretch the red string from the article to one of the notes.",
    "L3-LC-007": "Ryan is reading a music review full of industry terms. What is the primary purpose of using industry terminology in a music review? Place one record on the turntable.",
    "L3-LC-008": "A reviewer describes a song as emotional and powerful. Which revision best demonstrates performance analysis? Stomp on a pedal to rewrite the review.",
    "L3-LC-009": "A music review praises a song's lyrics, but overlooks its production. What is the key limitation for a reader? Slide the radio tuner to one station.",
    "L3-LC-010": "Sam is planning an elevator pitch. What is the primary purpose of a value proposition in an elevator pitch? Press a button, and ride the lift to that floor.",
    "L3-LC-011": "A person ends their elevator pitch with, I hope you'll consider working with me. What is the key weakness? Pull down the switch for the fault you find.",
    "L3-LC-012": "A student delivers an elevator pitch confidently, but uses the same version for a teacher and an investor. What is the likely impact? Aim the launcher, and fire confetti at one banner.",
    "L3-LC-013": "Tara is getting ready for her podcast. What is the primary purpose of preparing follow-up questions before a podcast interview? Roll the drum to your answer, then press record.",
    "L3-LC-014": "An interviewer notices their guest is giving brief, closed answers. What should they do? Put one picture on the studio monitor to show the next shot.",
    "L3-LC-015": "A guest hesitates to share deeper insights during a podcast. What should the interviewer evaluate first? Move the magnifier over the thing you would check first.",
    "L3-LC-016": "Tara is planning the dialogue for her film. What is a primary function of dialogue in a narrative text? Raise one curtain to show your answer.",
    "L3-LC-017": "Aria is about to perform. Which sentence best demonstrates the show, don't tell technique for nervousness? Drop one take into the gap in the film.",
    "L3-LC-018": "A writer wants to build tension in a mystery. Which dialogue best achieves this? Press a record button to add that line to the scene."
  };
  var SCREENS = {
    story: ['open1', 'open2', 'open3'],
    chapter1: ['ch1'], chapter2: ['ch2'], chapter3: ['ch3'],
    milestone1: ['m1'], milestone2: ['m2'], milestone3: ['m3'],
    finale: ['finale']
  };
  var App = window.App = window.App || {};
  App.NARRATION = {}; App.NARRATION_IDS = SCREENS;
  Object.keys(SCREENS).forEach(function (k) { App.NARRATION[k] = SCREENS[k].map(function (id) { return NARRATION[id]; }); });
})();
