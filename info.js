/**
 * CS198 Section Website Metadata (Ben Yan)
 * ------------------------------------
 * Information to put here so that anyone can readily create and publish their 
 * own section website with their template. Feel free to change anything around! :)
 */ 

/* information on the SL and what course they're teaching for! */
let WEBPAGE_TITLE = "CS106A Section"; // what shows up on webpage
let BROWSER_TITLE = "Ben's CS106A Section"; // what shows up on browser tab
let SL_NAME = "Ben Yan, the BTS Superfan"
let SL_SUNET = "bbyan"

/* logistical information on the section: when and where? */
let QUARTER = '🏝️ Summer 2026'
let LOCATION = "⛱️ CoDa B46"
let TIME = "⏱️ Thursday, 4:30 - 5:20 PM"
let TOP_BUTTONS = [QUARTER, LOCATION, TIME, "🎡 Welcome to Benjiland!"] // what to display beneath the title 

/* for the aesthetic images to greet the student: one on webpage, the other as the tab icon.
   current choices are "snorlax.jpg", "pikachu-and-ash.png", "your-name.png", feel free to add more! */
let WEBSITE_IMAGE = "res/your-name.png"
let WEBSITE_ICON = WEBSITE_IMAGE // by default, same as the website image

/* materials for each week, e.g., "Slides", "Handout", "Resources" */
/* note that "Resources" is a nested dictionary with resource names and links */
/* prob less relevant to CS106A/B, but also supports "Check-Off Form" and "Recording" !*/

let SECTION_1 = {"Title": "🤖 Karel the Robot",
			  "Date": new Date(2026, 7, 2), /* year, month, date for the Javascript Date class! */ 
			  "Slides": "https://tinyurl.com/cs106a-ben-sum26-section1",
              "Handout": "https://web.stanford.edu/class/archive/cs/cs106a/cs106a.1268/section/section1/",
              "IG Problem": "res/cs106a-summer26-ig1.pdf",
			  "Resources": {
			  		"✏️ Section Syllabus": "res/cs106a-sum26-section-syllabus.pdf",
                    "📚Karel Reference": "https://compedu.stanford.edu/karel-reader/docs/python/en/reference.html",
                    "⭕ IG Solution": "res/cs106a-summer26-ig1-solution.pdf"
			  }}

let SECTION_2 = {"Title": "🔀 Variables and Control Flow",
			  "Date": new Date(2026, 7, 9),
			  "Slides": "https://tinyurl.com/cs106a-ben-sum26-section2",
              "Handout": "https://web.stanford.edu/class/archive/cs/cs106a/cs106a.1268/section/section2/",
              "IG Problem": "res/cs106a-summer26-ig2.pdf",
			  "Resources": {
                    "📖Python Reference": "https://web.stanford.edu/class/archive/cs/cs106a/cs106a.1246/#/textbook",
                    "👒Style Guide": "https://web.stanford.edu/class/archive/cs/cs106a/cs106a.1268/resources/style_guide.html",
                    "⭕ IG Solution": "res/cs106a-summer26-ig2-solution.pdf"
			  }}

let SECTION_3 = {"Title": "🧮 Grid, Strings, and Lists of Lists",
			  "Date": new Date(2026, 7, 16),
			  "Slides": "https://tinyurl.com/cs106a-ben-sum26-section3",
			  "Handout": "https://web.stanford.edu/class/archive/cs/cs106a/cs106a.1268/section/section3/",
              "IG Problem": "res/cs106a-summer26-ig3.pdf",
			  "Resources": {
                    "📝 Lists Guide": "https://web.stanford.edu/class/archive/cs/cs106a/cs106a.1246/#/textbook/lists",
			  	    "🪢 Strings Guide": "https://web.stanford.edu/class/archive/cs/cs106a/cs106a.1246/#/textbook/strings",
                    "⭕ IG Solution": "res/cs106a-summer26-ig3-solution.pdf"
                    //"✏️ Midterm Practice": "https://web.stanford.edu/class/archive/cs/cs106a/cs106a.1268/assessments/1-midterm/",
			  }};

let MIDTERM_REVIEW = {"Title": "🎯 Midterm Review (Ben, Eugene, Rishi, and Iddah!)",
              "Category": "Review",
              "Date": new Date(2026, 7, 20),
              "Slides": "https://docs.google.com/presentation/d/1QB1Qb6ozL029UfbIjl8CpRrwJDj83GNb-UdHFyS5Nbw/edit?slide=id.g3f565ec37d8_0_104#slide=id.g3f565ec37d8_0_104",
              "Handout": "https://web.stanford.edu/class/archive/cs/cs106a/cs106a.1268/assessments/1-midterm/",
              "Resources": {
                    "🎥 Recording": "https://edstem.org/us/courses/99508/discussion/8166044"  
              }
              };

let SECTION_4 = {"Title": "📚 File Reading and Dictionaries",
			  "Date": new Date(2026, 7, 23),
			  "Slides": "https://tinyurl.com/cs106a-ben-sum26-section4",
			  "Handout": "https://web.stanford.edu/class/archive/cs/cs106a/cs106a.1268/section/section4",
              "IG Problem": "res/cs106a-summer26-ig4.pdf",
			  "Resources": {
			  	    "📙 Dictionaries Reference": "https://docs.python.org/3/tutorial/datastructures.html#dictionaries",
                    "🇬🇧 OED": "https://www.oed.com/?tl=true",
                    "⭕ IG Solution": "res/cs106a-summer26-ig4-solution.pdf"
			  }};

let SECTION_5 = {"Title": "🪺 Nested Dictionaries and Classes",
			  "Date": new Date(2026, 7, 30),
			  "Slides": "https://tinyurl.com/cs106a-ben-sum26-section5",
			  "Handout": "https://web.stanford.edu/class/archive/cs/cs106a/cs106a.1268/section/section5/",
			  //"IG Problem":  "res/cs106a-summer26-ig5.pdf",
              "Resources": {
                    "Add Friendship Solution": "res/make_friends.py",
                    //"Class Syntax": "https://docs.python.org/3/tutorial/classes.html#class-definition-syntax",
			  	     //"⭕ IG Solution": "res/cs106a-summer26-ig5-solution.pdf",
			  }};

let SECTION_6 = {"Title": "🎨 Graphics, Sorting, and Tuples",
			  "Date": new Date(2026, 8, 6),
			  "Slides": "https://tinyurl.com/cs106a-ben-sum26-section6",
			  "Handout": "https://web.stanford.edu/class/archive/cs/cs106a/cs106a.1268/section/section6/",
			  "Resources": {
			  		"Graphics Guide": "https://web.stanford.edu/class/archive/cs/cs106a/cs106a.1246/#/textbook/shapes"
			  }};

let FINAL_REVIEW = {"Title": "👏 Final Review Session (Ben, Eugene, Rishi, and Iddah!)",
              "Category": "Review",
              "Date": new Date(2026, 8, 9),
              //"Slides": "https://web.stanford.edu/class/archive/cs/cs106a/cs106a.1268/lectures/20-finalreview/",
              "Slides": "https://docs.google.com/presentation/d/1bi66PGD-vwMZvqqErGLRtNTSIYdbqpFb2OicUAZOjdI/edit?usp=sharing",
              "Handout": "https://web.stanford.edu/class/archive/cs/cs106a/cs106a.1268/assessments/2-final/",
              "Resources": {
                    "🎥 Recording": "https://stanford-pilot.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=f15e3a9f-cf40-4f46-94a2-b46b0175f060", //"https://edstem.org/us/courses/99508/discussion/8166044"
                    "Practice Exam 2": "https://web.stanford.edu/class/archive/cs/cs106a/cs106a.1268/assessments/2-final/practice_final_2.pdf"
              }
              };

let SECTION_7 = {"Title": "♥️  Extra Review, Boba Party, and Parting Thoughts",
			  "Date": new Date(2026, 8, 13),
			  "Slides": "https://tinyurl.com/cs106a-ben-sum26-section7",
              "Handout": "https://web.stanford.edu/class/archive/cs/cs106a/cs106a.1268/section/section7/",
			  "Resources": {
			     
			  }};


/* change this to show which sections are fully visible, and which ones are faded / semi-translucent */
let ACTIVE_SECTIONS = [SECTION_1, SECTION_2, SECTION_3, MIDTERM_REVIEW, SECTION_4, SECTION_5, SECTION_6, FINAL_REVIEW, SECTION_7];
let FUTURE_SECTIONS = [];

/* the first paragraph or welcome mat students see when they visit the page! 
   you can embed HTML within this, e.g., links, bolding, your choice!*/
let WELCOME_MESSAGE = [
`
<p>Hello and welcome! I'm Ben, and is my homepage for CS106A section slides,
links to handouts, and general resources. If you have any questions, 
please reach out! So excited to meet you all, and for a
beautiful quarter & journey of learning in CS106A.</p>
`];

/* the paragraph students see after the schedule, with section logistics / LaIR times */
let SECTION_MECHANICS = [
`
<p>Section is evaluated on attendance, participation, and making a sincere effort
(as opposed to getting everything right), and is worth 5 percent of your course grade!</p>
<br>
<p>For getting help in CS106A, please see the course website on the office hours mosaic
each week and the EdStem forum. <b>My LAIR shift is generally Tuesdays, 5 - 7 PM,</b> and
would love to see you there! I'm also generally happy to stay 
after section if I can help with anything, e.g., all things 106A, CS generally, Stanford, campus life, etc.</p>
`];
 
/* a footnote to put down your name, as well as any fun messages for students or others :D */
let WEBSITE_FOOTNOTE = 
`
© Ben Yan. Oh look, I'm twinning with Kevin Wang's stunning
<a href="https://stanford.edu/~kevjwang/cs106a" target="_blank" rel="noopener noreferrer" 
style = "text-decoration: none; color: darkblue;"> section website here 💫.</a>
`

/* optional: archived webpages, if you have some you want to link from prior quarters!
if JavaScript object / dictionary below is empty, this section won't display '*/
let ARCHIVED_PAGES_MESSAGE = "In case you're looking for a different section webpage! :)";
let ARCHIVED_PAGES = {
    "CS106A (Winter 26)": "https://stanford.edu/~bbyan/cs106a-win2026",
    "CS106B (Spring 26)": "https://stanford.edu/~bbyan/cs106b",
    "CS107 (Spring 26)": "https://stanford.edu/~bbyan/cs107",
    "CS107 (Winter 26)": "https://stanford.edu/~bbyan/cs107-win2026",
    "CS107 (Spring 25)": "https://stanford.edu/~bbyan/cs107-spr2025",
    "CS107 (Winter 25)": "https://stanford.edu/~bbyan/cs107-win2025",
    "CS106S (Spring 25)": "https://cs106s.stanford.edu",
};
