/**
 * CS198 Section Website Metadata (Ben Yan)
 * ------------------------------------
 * Information to put here so that anyone can readily create and publish their 
 * own section website with their template. Feel free to change anything around! :)
 */ 

/* information on the SL and what course they're teaching for! */
let WEBPAGE_TITLE = "CS109 Section 💗"; // what shows up on webpage
let BROWSER_TITLE = "Ben's CS109 Section 💗"; // what shows up on browser tab
let SL_NAME = 'Ben Yan';
let SL_SUNET = "bbyan"

/* logistical information on the section: when and where? */
let QUARTER = '🧣 Winter 2027'
let PLACE = '🌲 Stanford University'
let MESSAGE = `🍑 Try Out "The Chris Piech" at On-Call Cafe!`
let TOP_BUTTONS = [QUARTER, PLACE, MESSAGE]; // "🎡 Welcome to Jerryland!"] // what to display beneath the title 

/* for the aesthetic images to greet the student: one on webpage, the other as the tab icon.
   current choices are "snorlax.jpg", "pikachu-and-ash.png", "your-name.png", feel free to add more! */
let WEBSITE_IMAGE = "res/serena-joy.jpg"
let WEBSITE_ICON = WEBSITE_IMAGE; // by default, same as the website image

/* materials for each week, e.g., "Slides", "Handout", "Resources" */
/* note that "Resources" is a nested dictionary with resource names and links */
/* prob less relevant to CS106A/B, but also supports "Check-Off Form" and "Recording" !*/

//let ALL_COLORS = ["purple", "darkslateblue", "green", "darkred", "orange", "gray"];

let SECTION_1 = {"Title": "🤗 Welcome to Section, Intros, Core Probability!",
             "Song": "404 New Era by KiiiKiii",
			    "Date": new Date(2027, 1, 11), 
                "Resources": [
                   {name: "Slides", color: "#bcb3ff", shadow: "#7a68ff", link: ""},
                   {name: "Notes", color: "skyblue", shadow: "dodgerblue", link: ""},  
                   {name: "Handout", color: "#ffaaea", shadow: "hotpink", link: ""},
                   {name: "Handout (Ben's Version)", color: "plum", shadow: "orchid", link: ""},
                   {name: ""},
                   //{name: "Solutions", color: "darkslateblue", link: ""}
                   {name: "Section Syllabus", color: "#f1b8ff", shadow: "#fc52ff", link: ""},
                   {name: "Solutions", color: "#acffaa", shadow: "#1af421", link: ""},
                   {name: "Solutions (Ben's Version)", color: "#a3ffe8", shadow: "#1ddeae", link: ""},
                ]                    
}

let SECTION_2 = {"Title": "🎲 Random Variables, Uncertainty!",
			      "Date": new Date(2027, 1, 18), 
                  "Song": "Expectations by Olivia Rodrigo, featuring Chappell Roan",
               "Resources": []                    
}

let SECTION_3 = {"Title": "⚗️ Poisson Antidotes and Exponential Variables!",
			    "Date": new Date(2027, 1, 25), 
                 "Song": "The Cure by Olivia Rodrigo",
             "Resources": []                      
}

let SECTION_4 = {"Title": "🫂 Gaussians, Inference, Joint Probabilities!",
			    "Date": new Date(2027, 2, 1), 
                 "Song": "We Are Never Ever Getting Back Together by Taylor Swift",
             "Resources": []                          
}

let SECTION_5 = {"Title": "👯 Independent & Identically Distributed Variables!",
                "Song": "The Real Slim Shady by Eminem",
			    "Date": new Date(2027, 2, 8), 
             "Resources": []                         
}

let SECTION_6 = {"Title": "⏳ Algorithmic Analysis, Central Limit Theorem!",
                "Song": "Closer by The Chainsmokers",
			    "Date": new Date(2027, 2, 15), 
             "Resources": []                           
}

let SECTION_7 = {"Title": "🤖 Machine Learning, MLE, Logistic Regression!",
                "Song": "1 step forward, 3 steps back by Olivia Rodrigo",
			    "Date": new Date(2027, 2, 22), 
             "Resources": []                          
}

let SECTION_8 = {"Title": "🦾 Classifiers, Modeling, Reinforcement Learning!",
                "Song": "Yes or Yes by TWICE",
			    "Date": new Date(2027, 2, 29), 
             "Resources": []                          
}


let SECTION_9 = {"Title": "🥹 Final Review, Parting Thoughts, and Thank You!!",
             "Song": "You Seem Pretty Sad For Someone So In Love with CS109 by \"Ben Yan\"",
			    "Date": new Date(2027, 3, 1), 
            "Resources": []                           
}

/* change this to show which sections are fully visible, and which ones are faded / semi-translucent */
let ACTIVE_SECTIONS = [SECTION_1];
let FUTURE_SECTIONS = [SECTION_2, SECTION_3, SECTION_4, SECTION_5, SECTION_6, SECTION_7, SECTION_8, SECTION_9]; 

let WELCOME_MESSAGE = `
<p>CS109, not a typo. I've gracefully retired from <a target="_blank" rel="noopener noreferrer" href="https://stanford.edu/~bbyan/cs107" >CS107</a> to begin a new adventure <3.</p>
<p style = 'margin-top: 10px'>Hello and welcome! This is my homepage for my CS109 section materials, including my hand-crafted slides, notes, handouts, solutions, and links to as many resources as I could find glittering the World Wide Web. If you have any questions, please reach out. I'm so excited to meet you all, and to TA for this lovely course for the very first time yay!</p>

<!--<p style = 'margin-top: 10px'>My section / tutorial times are listed below, though you're only required to attend one!</p>
<ul style = 'margin-top: 10px'>
    <li>TBA 🚧</li>
</ul>-->
`;

/* the paragraph students see after the schedule, with section logistics / LaIR times */
let SECTION_MECHANICS = [
`
<p>Section is evaluated on attendance, participation, and making a sincere effort
(as opposed to getting everything right), and is worth TBA percent of your course grade!</p>
<br>
<p>For getting help in CS109, please see the course website on the office hours mosaic
each week and the EdStem forum. <b>My office hours are generally TBA,</b> and
would love to see you there! I'm also generally happy to stay 
after section if I can help with anything, e.g., all things CS109, CS at Stanford generally, campus life, etc.</p>
`];

let WEBSITE_FOOTNOTE = 
`
<b>© Ben Yan 2026</b>. No LLMs were used in the creation of this website or its inhabitants</a>.
`

/* optional: archived webpages, if you have some you want to link from prior quarters!
if JavaScript object / dictionary below is empty, this section won't display '*/
/*let ARCHIVED_PAGES_MESSAGE = "In case you're looking for a different section webpage! :)";
let ARCHIVED_PAGES = {
    "CS106A (Winter 26)": "https://stanford.edu/~bbyan/cs106a-win2026",
    "CS106B (Spring 26)": "https://stanford.edu/~bbyan/cs106b",
    "CS107 (Spring 26)": "https://stanford.edu/~bbyan/cs107",
    "CS107 (Winter 26)": "https://stanford.edu/~bbyan/cs107-win2026",
    "CS107 (Spring 25)": "https://stanford.edu/~bbyan/cs107-spr2025",
    "CS107 (Winter 25)": "https://stanford.edu/~bbyan/cs107-win2025",
    "CS106S (Spring 25)": "https://cs106s.stanford.edu",
};*/
