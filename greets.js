const greets = [
  "You have a good day!",
  "Wishing you a wonderful and productive day ahead!",
  "Hope your day is filled with joy and success!",
  "May your day bring you plenty of smiles and positive energy!",
  "Have a truly fantastic day!",
  "Wishing you a calm, bright, and beautiful day!",
  "Hope everything goes smoothly for you today!",
  "Make it an amazing day!",
  "you have good day",
  "a good year 200011",
  "44556"
];
function randomGreets(){
  const index = Math.floor(Math.random() * greets.length);
  return greets[index];

} 

module.exports = {randomGreets, greets}