/**
 * CS198 Section Website Renderer (Ben Yan)
 * ------------------------------------
 * Renders the section website (welcome paragraph, colorful grid schedule
 * with links, footnote), all from the data provided in section-info.js!
 */

let BUTTON_COLORS = {"Slides": "purple", "Handout": "darkslateblue", "Resource": "green",
                    "Check-Off Form": "darkred", "Recording": "orange", "IG Problem": "orange"};
let DEFAULT_BUTTION_COLOR = "green";
let ALL_COLORS = ["purple", "darkslateblue", "green", "darkred", "orange"];
 
let TITLEBUTTON_STYLES = "background-color: lavender; box-shadow: 3px 3px #a78bfa; font-size: 14px";
let SECTION_PANEL_STYLE = "background-color: lavender; box-shadow: 3px 3px #a78bfa";

let TITLEBUTTON_CLASSES = ["chip", "~neutral", "!normal", "bg-neutral-100", "mb-2", "mr-2"];
let SCHEDULE_CLASSES = ["grid", "grid-flow-row-dense", "gap-5", "grid-cols-4", "md:grid-cols-7"];
let ENTRY_CLASSES = ["chip", "~neutral", "!low", "bg-neutral-50"];
let INFO_CLASSES = ["col-span-3", "md:col-span-6"];
let SPAN_CLASSES = ["chip", "~neutral", "!low", "bg-neutral-50"];

let COLOR_TO_BUTTON_CLASS = {"purple": "~urge", "green": "~positive", "darkslateblue": "~info",
                            "orange": "~warning", "gray": "~neutral", "darkred": "~critical"}

function create_button(link, buttonName, buttonColor){
    // buttonType out of slides (purple), handout (blue), resources (green)
	let buttonLink = document.createElement("a");
	buttonLink.setAttribute("href", link);
	for (let classType of ["chip", "m-2", "ml-0"]){
		buttonLink.classList.add(classType);
	}
	buttonLink.classList.add(COLOR_TO_BUTTON_CLASS[buttonColor]);
    
	buttonLink.setAttribute("target", "_blank");
	buttonLink.setAttribute("rel", "noopener noreferrer");
	buttonLink.style.cssText = `box-shadow: 3px 3px ${buttonColor}; text-decoration: none; font-size: 14px`;
	buttonLink.innerHTML = buttonName;
	return buttonLink;
}
/* i.e. use case: create_button("https://www.google.com, "Slides", "purple"); */

function add_button(sectionLinks, sectionInfo, buttonType, faded){
    let link = (buttonType in sectionInfo) ? sectionInfo[buttonType] : "";
    let buttonColor = (buttonType in BUTTON_COLORS) ? BUTTON_COLORS[buttonType] : DEFAULT_BUTTION_COLOR;
    let button = create_button(link, buttonType, buttonColor);
	if (faded) button.removeAttribute("href");
	sectionLinks.appendChild(button);
    return button;
} /* note that sectionLinks is on-screen HTML <p> object to which we add the button */

function create_dualbox(faded){
    let scheduleDualBox = document.createElement("div");
    for (let class_info of SCHEDULE_CLASSES){
		scheduleDualBox.classList.add(class_info);
	}
	if (faded) scheduleDualBox.style.cssText = "opacity: 0.4";
    return scheduleDualBox;
} /* creates two-panel display, one with the section #, and the other with section content */

function create_left_panel(section_category){
    let scheduleEntry = document.createElement("div");
    
	let scheduleSpan = document.createElement("span");
	for (let class_info of SPAN_CLASSES){
		scheduleSpan.classList.add(class_info);
	}
	scheduleSpan.style.cssText = SECTION_PANEL_STYLE;
	scheduleSpan.innerHTML = section_category; // e.g., Section 2, Review, etc.
    //"Section  " + section_number;

	scheduleEntry.appendChild(scheduleSpan);
    return scheduleEntry;
} /* creates left side of the section schedule, with the section numbers in neat little buttons */

function create_right_panel_with_links(section_info, section_number, faded){
    let scheduleInfo = document.createElement("div");
    for (let class_info of INFO_CLASSES){
		scheduleInfo.classList.add(class_info);
	}
    
    /* add the section title, plus the section's date / time to the right panel */
    let sectionTitle = document.createElement("p");
	sectionTitle.innerHTML = "<strong>" + section_info["Title"] + "</strong>";
    sectionTitle.innerHTML += " — " + stringify_date(section_info["Date"]); // " — " + section_info["date"];
	scheduleInfo.appendChild(sectionTitle);
    
    /* below the section title, add the buttons with links to slides, resources, etc. */
    let sectionLinks = document.createElement("p");
    add_button(sectionLinks, section_info, "Slides", faded);
    add_button(sectionLinks, section_info, "Handout", faded);
    if ("Check-Off Form" in section_info) add_button(sectionLinks, section_info, "Check-Off Form", faded);
    if ("Recording" in section_info) add_button(sectionLinks, section_info, "Recording", faded);
    if ("IG Problem" in section_info) add_button(sectionLinks, section_info, "IG Problem", faded);

    // place the resource links / green buttons on a new line, if it's better for spacing
    if (Object.entries(section_info["Resources"]).length >= 3){
        sectionLinks.appendChild(document.createElement("br"));
    }

    for (const [resourceName, resourceLink] of Object.entries(section_info["Resources"])) {
		add_button(sectionLinks, section_info["Resources"], resourceName, faded);
	}
    scheduleInfo.appendChild(sectionLinks);
    
    return scheduleInfo; 
} /* creates right side of the section schedule, with the links to handouts & resources */

function add_week(section_category, section_info, faded){
	let schedule = document.getElementById("my-schedule");
    let scheduleDualBox = create_dualbox(faded);
    
    /* creates a two-panel display with section titles / numbers  on left, section materials on right */
    let scheduleLeftPanel = create_left_panel(section_category);
	let scheduleInfo = create_right_panel_with_links(section_info, section_category, faded);
    scheduleDualBox.appendChild(scheduleLeftPanel);
	scheduleDualBox.appendChild(scheduleInfo);
    
    schedule.appendChild(scheduleDualBox);
}

function stringify_date(date){
    return `${date.getMonth()}/${date.getDate()}`;
}

function add_schedule(){
	let schedule = document.getElementById("my-schedule");
	let p = document.createElement("p");
	let section_num = 1;
    let num_active_sections = ACTIVE_SECTIONS.length;
	for (let week_info of ACTIVE_SECTIONS.concat(FUTURE_SECTIONS)){
        let section_title = ("Category" in week_info) ? week_info["Category"] : `Section ${section_num}`
		add_week(section_title, week_info, section_num > num_active_sections);
		if (!("Category" in week_info)){ // doesn't count as a numbered section, e.g., Midterm Review
            section_num++;
        } else {
            num_active_sections--; 
        }
	}
}


function add_images(){
	let website_img = document.getElementById("website-image");
	let webicon_img = document.getElementById("webicon-image");

	website_img.setAttribute("src", WEBSITE_IMAGE);
	webicon_img.setAttribute("href", WEBSITE_ICON);
}

function create_title_button(top_message){
    let button = document.createElement("span");
    button.innerHTML = top_message;

    for (let button_class of TITLEBUTTON_CLASSES){
        button.classList.add(button_class);
    }
    button.style.cssText = TITLEBUTTON_STYLES;
    return button;
}

function add_title(){
	document.getElementById("meta-title").innerHTML = BROWSER_TITLE;
	document.getElementById("course-title").innerHTML = WEBPAGE_TITLE;
	document.getElementById("sl-name").innerHTML = SL_NAME + " " + " (" +  SL_SUNET + "@stanford.edu)";

	let title_cards = document.getElementById("title-cards");
	for (let top_button_message of TOP_BUTTONS){
		title_cards.appendChild(create_title_button(top_button_message));
	}

	document.getElementById("opening-paragraph").innerHTML = WELCOME_MESSAGE;
}

function add_section_info(){
	let sectionMechanicsParagraph = document.getElementById("mechanics-paragraph");
	sectionMechanicsParagraph.innerHTML = SECTION_MECHANICS;
}

function add_archived_pages(){
    if (Object.keys(ARCHIVED_PAGES).length == 0) return; // exit if no archived pages to display
    
	let schedule = document.getElementById("main-body");
    
    /* create the title header for archived pages */
	let archivedPages = document.createElement("h2");
    archivedPages.setAttribute("id","archive");
	archivedPages.innerHTML = "Archived Pages";
	archivedPages.style.cssText = "margin-top: 20px";
    schedule.appendChild(archivedPages);
    
    /* add the text below / welcome mat inviting students to explore other pages yay */
    let archivedMessage = document.createElement("p");
    archivedMessage.innerHTML = ARCHIVED_PAGES_MESSAGE;
    schedule.appendChild(archivedMessage);
    
    /* adds the portals / links below to the storied history of your sections, past & present */
	let archivedLinks = document.createElement("p");
    let color_idx = 0;
    for (const [pageName, pageLink] of Object.entries(ARCHIVED_PAGES)) {
        let button = create_button(pageLink, pageName, ALL_COLORS[color_idx % ALL_COLORS.length]);
        archivedLinks.appendChild(button);
        color_idx++;
	}
	schedule.appendChild(archivedLinks);
}

function add_footer(){
	document.getElementById("footer").innerHTML = WEBSITE_FOOTNOTE;
}

document.addEventListener("DOMContentLoaded", function() {
	add_title();
	add_images();
	add_schedule();
	add_section_info();
    add_archived_pages();
	add_footer();
});
