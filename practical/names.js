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

function chooseName() {
  const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
  const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
  return `${firstName} ${lastName}`;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = chooseName;
}

if (typeof window !== "undefined") {
  window.selectName = chooseName;
}
