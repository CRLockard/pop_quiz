let score = 0;

const questionOneInput = prompt(`What animal says "Moo"?
    [1] Dog
    [2] Cow`);

const questionOne = Number(questionOneInput);

if (Number.isNaN(questionOne)) {
  alert("Please enter the number of your selection");
} else if (questionOne < 1 || questionOne > 2) {
  alert("Please select 1 or 2.");
} else if (questionOne === 1) {
  alert("Hmmm....");
} else if (questionOne === 2) {
  alert("Good job, that was a hard one!");
  score++;
}

const questionTwoInput = prompt(`Blue and what other color make green?
    [1] Yellow
    [2] Red`);

const questionTwo = Number(questionTwoInput);

if (Number.isNaN(questionTwo)) {
  alert("Please enter the number of your selection");
} else if (questionTwo < 1 || questionTwo > 2) {
  alert("Please select 1 or 2.");
} else if (questionTwo === 2) {
  alert("I really thought you would get that. :(");
} else if (questionTwo === 1) {
  alert("WOAH GENIUS!");
  score++;
}

const questionThreeInput =
  prompt(`What is the longest word in the English language?
    [1] Ball
    [2] pneumonoultramicroscopicsilicovolcanoconiosis`);

const questionThree = Number(questionThreeInput);

if (Number.isNaN(questionThree)) {
  alert("Please enter the number of your selection");
} else if (questionThree < 1 || questionThree > 2) {
  alert("Please select 1 or 2.");
} else if (questionThree === 1) {
  alert(
    "Don't beat yourself up, Who would have known that pneumonoultramicroscopicsilicovolcanoconiosis is the long word?",
  );
} else if (questionThree === 2) {
  alert("Somebody call MENSA!");
  score++;
}

if (score === 0) {
  alert(`Quiz Complete!!!
Calculating your score!`);
  alert("Calculating");
  alert("Calculating...");
  alert(`I would recommend skipping bar trivia. 
    you scored ${score} out of 3.... :(`);
} else if (score === 3) {
  alert(`Quiz Complete!!`);
  alert(`I'd be impressed if I wasn't sure you cheated...`);
  alert(`PERFECT SCORE
    you got ${score} out of 3 correct!`);
  alert("**cough** Cheater **cough**");
} else {
  alert(`You did what I'm sure is your best!
    You got ${score} out of 3 correct.`);
}
