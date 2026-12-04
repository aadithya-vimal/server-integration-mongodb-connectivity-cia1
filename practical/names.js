const firstNames = [
  "Aarav",
  "Diya",
  "Vihaan",
  "Ananya",
  "Arjun",
  "Isha",
  "Kabir",
  "Meera",
  "Advik",
  "Saanvi",
];

const lastNames = [
  "Sharma",
  "Patel",
  "Kumar",
  "Reddy",
  "Nair",
  "Mehta",
  "Singh",
  "Iyer",
  "Joshi",
  "Gupta",
];

module.exports = function selectName() {
  const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
  const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
  return `${firstName} ${lastName}`;
};
