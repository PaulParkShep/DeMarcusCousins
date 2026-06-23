const phrases = ["Fuck you!", "I love you!", "I am indifferent!"];

const profiles = [
    "father of three",
    "carreer criminal",
    "known Islamic hactivist",
    "bootleg DVD salesman",
    "small run malt liquor brewer",
    "deli meat eating champion",
    "Counter Strike 2 pro-league team owner",
    "Overwatch 2 cheat developer",
    "FedEx delivery driver",
    "professional e-poker player",
    "VR Chat e-sex connoisseur",
    "Verizon salesrep",
    "Walmart security guard",
    "Cutwater enthusiast",
    "Battle-Engie main in comp TF2",
    "English-to-Swahili translator",
    "member of the Turkish, Batman region, armed forces",
    "Rule34 moderator"
];
const profileIndex = Math.floor(Math.random() * profiles.length);
const randProfile = profiles[profileIndex];

const topics = [
    "website demarcuscousins.org",
    "action/historical drama film \"In Stalingrad's Embrace\"",
    "revolutionary handicap-friendly pencils",
    "cigarello company \"Black & Wilds\"",
    "cookbook all about using Pepsi products",
    "acquisition of the software company Microsoft after their disasterous launch of Windows 27",
    "homebrew Linux distro \"Fuckyounux\"",
    "reddit community r/autisticminecraftfans",
    "huge penis. Like, actually massive, it's scary"
];
const topicsIndex = Math.floor(Math.random() * topics.length);
const randTopic = topics[topicsIndex];

const state = ["is", "was"];
const stateIndex = Math.floor(Math.random() * state.length);
const randState = state[stateIndex];

const deaths = [
    "Gang related shooting",
    "THC-A overdose",
    "Crushed by a vending machine",
    "Drank too much Dr. Pepper",
    "Killed by Herobrine",
    "Narco-Terrorism",
    "Assassinated for political beliefs",
    "Cooked alive on a Blackstone™ Griddle",
    "[Intentional Game Design]",
    "Choked on baconbits",
    "Accidental cremation",
    "Jumped on like a Goomba",
    "Firework related accident",
    "Became a crockpot"
];
const deathIndex = Math.floor(Math.random() * deaths.length);
const randDeath = deaths[deathIndex];

// 1. Generate a random index (0, 1, or 2)
const randomIndex = Math.floor(Math.random() * phrases.length);

// 2. Use that index to grab the actual string from the array
const randPhrase = phrases[randomIndex];

// 3. (Optional) Inject it into your HTML!
// For example, if you want to change the text of your <h1> when the page loads:
window.addEventListener('DOMContentLoaded', () => {
    // Target the paragraph tag inside the sidebar instead of the h1
    const subtext = document.querySelector('.doa');
    if (randState === "is") {
        subtext.textContent = "     ";
    } else {
        subtext.textContent = `Cause of death: ${randDeath}`;
    }
});

const fullSentence = `DeMarcus Cousins ${randState} a ${randProfile} best known for his ${randTopic}.`;

window.addEventListener('DOMContentLoaded', () => {
    const moodParagraph = document.getElementById('whoAmI');
    if (moodParagraph) {
        moodParagraph.textContent = fullSentence;
    }
});
