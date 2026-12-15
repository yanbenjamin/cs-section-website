/**
 * CS198 Section Website Metadata (Ben Yan)
 * ------------------------------------
 * Information to put here so that anyone can readily create and publish their 
 * own section website with their template. Feel free to change anything around! :)
 */ 

/* information on the SL and what course they're teaching for! */
let WEBPAGE_TITLE = "Ben's CS Section Leading Materials"; // what shows up on webpage
let BROWSER_TITLE = "Ben's Section Leading Materials"; // what shows up on browser tab
let SL_NAME = "CS198 Small Group #1 (Ben, Eugene, Nifemi)"
let SL_SUNET = "bbyan"

/* logistical information on the section: when and where? */
let CLASS = `🧑‍🏫 CS198: Teaching Computer Science`
let QUARTER = '🍁 Autumn 2026'
let MESSAGE = `👋 Welcome to the #1 SG!`
//let SGL = `👤 Eugene, Nifemi, and Ben!`
//let LOCATION = "🏛️ CoDa B45"
//let TIME = "⏱️ Monday, 4:30 - 5:20 PM"
let TOP_BUTTONS = [CLASS, QUARTER, MESSAGE]; // "🎡 Welcome to Jerryland!"] // what to display beneath the title 

/* for the aesthetic images to greet the student: one on webpage, the other as the tab icon.
   current choices are "snorlax.jpg", "pikachu-and-ash.png", "your-name.png", feel free to add more! */
let WEBSITE_IMAGE = "res/gojo-geto-shoko.png"
let WEBSITE_ICON = WEBSITE_IMAGE // by default, same as the website image

/* materials for each week, e.g., "Slides", "Handout", "Resources" */
/* note that "Resources" is a nested dictionary with resource names and links */
/* prob less relevant to CS106A/B, but also supports "Check-Off Form" and "Recording" !*/

//let ALL_COLORS = ["purple", "darkslateblue", "green", "darkred", "orange", "gray"];

let SECTION_1 = {"Title": "Welcome to CS198! Intro to Teaching CS and LaIR",
			  "Date": new Date(2026, 9, 23), 
              "Resources": [
                   {name: "CS106A Slides", color: "darkslateblue", link: "https://tinyurl.com/cs106a-ben-slides-remastered"},
                   {name: "CS106A Slides (Spring/Summer)", color: "green", link: "https://tinyurl.com/cs106a-ben-spring-summer"},
                   {name: "CS106B Slides", color: "orange", link: "https://tinyurl.com/cs106b-ben-slides-remastered"},
                   {name: "CS106AX Slides", color: "purple", link: "https://tinyurl.com/ben-cs106ax-slides-dev"},
                   {name: "CS107 Materials Menagerie (just for kicks 😜)", color: "darkred", link: "https://tinyurl.com/cs107-spr26-lab-slides"},
                   {name: ""},
                   {name: "My Section Website", color: "gray", link: "https://stanford.edu/~bbyan/cs106a"},
                   {name: "Section Website (Source Code Template)", color: "gray", link: "https://github.com/yanbenjamin/cs-section-website"}
              ]                    
}

let SECTION_2 = {"Title": "Grading and IGs Workshop, Prepping for First Section",
			  "Date": new Date(2026, 9, 30),
			  "Resources": [
                    {name: "Section Syllabus", color: "green", link: "https://drive.google.com/drive/folders/1y081wlXU0nimfXUlfxkjZkgsduN3ze-b?usp=drive_link"},
                    {name: "Welcome Email!", color: "darkslateblue", link: "https://docs.google.com/document/d/1HOMnMnRiDMrSUrUccfBz5QMmFQRPLS2wcDkO0HwtEkA/edit?usp=sharing"},
                    {name: "IG Signup Email", color: "orange", link: "https://docs.google.com/document/d/1e5nV8_lQBEeErgFATJGXYqryY6l23HegF7VWnI3PvQo/edit?usp=drive_link"},
                    //{name: "Custom IG Problems", color: "orange", link: ""},
                    {name: "Icebreaker Ideas!", color: "purple", link: "https://docs.google.com/document/d/1GruftI0vk3QLpKHdno9mY807zrhs54t2Ccb-Pdx5BKM/edit?usp=drive_link"},
                    //{name: "CS106A IG Challenge Problems 😈", color: "gray", link: "https://drive.google.com/drive/folders/1woIsIjYIATKnQmvb03Xtj-xgjbDi-gKw?usp=sharing"}
			  ]}

let SECTION_3 = {"Title": "Leading a Section for Everyone (LaSFE)",
			  "Date": new Date(2026, 10, 7),
			  "Resources": [
			  		{name: "Inclusive Practices for SLs by Ryan Guan", color: "darkslateblue", link: "https://docs.google.com/document/d/1GFdobij50ax6J1zmEbvPoBYXKCyNTrBLyz6V65d7pjs/edit?usp=sharing"},
			  ]};

let SECTION_4 = {"Title": "Super Special Secret Workshop / Miscellaneous Pedagogy",
			  "Date": new Date(2026, 10, 14),
			  "Resources": [
			  		 {name: "Ben's YouTube Channel", color: "darkslateblue", link: "https://www.youtube.com/@BenjaminBYan"},
                     {name: "Textbook Excerpts (Part I - JavaScript)", link: "https://web.stanford.edu/class/cs106ax/res/ben-notes/"},

                     {name: "Excerpts (Part II - Python) TBA", link: ""},
                     {name: "😈 My IG Problems", color: "purple", link: "https://drive.google.com/drive/folders/1woIsIjYIATKnQmvb03Xtj-xgjbDi-gKw?usp=drive_link"},
                     {name: "🎼 Spotify Playlist", color: "orange", link: "https://open.spotify.com/playlist/3AEPxU8nsskjwE2500AQbf?si=c8bf94dd0f654d60"}
                     
			  ]};


/* change this to show which sections are fully visible, and which ones are faded / semi-translucent */
let ACTIVE_SECTIONS = [SECTION_1, SECTION_2, SECTION_3, SECTION_4];
let FUTURE_SECTIONS = []; //[SECTION_3, SECTION_4]; //SECTION_3, SECTION_4];

let WELCOME_MESSAGE = `
Hello! I'm Ben Yan, and I'm so excited to be teaching this CS198 small group with Eugene and Nifemi! I'm figuring out a way to share my miniworld of section leading materials in an organized, efficient, and visually splendiferous way—so for now, I've enlisted my retro website template to create a little homepage for our small group :).
<br>
<br>
<em>It's not much, but it's honest work</em>, as they say. In life, you naturally have good and bad days, and likewise, I have good and bad teaching literatures, and some so bad they can keep me up at night :(. As such, I won't vouch for the quality of all these works and antiques, but I trust your thrifting senses to find anything that may prove useful to you!
<br>
<br>
Anyway, on this webpage, I've constellated links to <b>old and remastered section slides</b> (CS106A, 106B, 106AX ♥️), <b>section syllabi and welcome emails</b>, <b>custom handouts</b>, <b>practice problems</b>, et cetera. In terms of more exotic species and wild birds in this pedagogical zoo, I've also included <b>silly videos</b> and <b>life updates</b> that I've shared with students, instructions on deploying your very own <b>section website</b> via the myth machines, and <b>textbook excerpts</b> from a new course reader I wrote this September! All materials are organized by the Mon / Wed workshop week that I felt they were most pertinent to. Anything more CS198 confidential will be shared directly on Slack!
<br>
<br>
If there's any issues here, or there's any anything that you'd like to see added, I'd love to hear it! :) Please drop me a note on Slack or at <a href="mailto:judebenlingyan@stanford.edu">judebenlingyan@stanford.edu</a> 🏴󠁧󠁢󠁥󠁮󠁧󠁿.
`;

let WEBSITE_FOOTNOTE = 
`
© Ben Yan 2026. No AI or LLMs were used in the making of this nostalgic piece of <a href="https://www.youtube.com/watch?v=jMHHaojtfis" target="_blank" rel="noopener noreferrer">junk</a>.
`
