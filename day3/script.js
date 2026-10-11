let notes = [
  { id: 1, text: "Buy milk and bread", category: "personal" },
  { id: 2, text: "Finish the Day 3 assignment", category: "study" },
  { id: 3, text: "Email the project report to Grace", category: "work" },
  { id: 4, text: "Revise JavaScript arrays", category: "study" },
  { id: 5, text: "Call mum", category: "personal" },
];

function searchNotes(word) {
  const lowerWord = word.toLowerCase().trim();
  if (lowerWord === "") return [];
  return notes.filter((note) => note.text.toLowerCase().includes(lowerWord));
}

function longestNote() {
  if (notes.length === 0) return null;
  let longest = notes[0];
  for (const note of notes) {
    if (note.text.length > longest.text.length) {
      longest = note;
    }
  }
  return longest;
}

function countByCategory() {
  const counts = {};
  for (const note of notes) {
    const cat = note.category;
    if (counts[cat]) {
      counts[cat] += 1;
    } else {
      counts[cat] = 1;
    }
  }
  return counts;
}

function getSummary() {
  const total = notes.length;
  if (total === 0) return "You have no notes yet.";
  const counts = countByCategory();
  const parts = [];
  for (const cat in counts) {
    parts.push(`${counts[cat]} ${cat}`);
  }
  const label = total === 1? "note" : "notes";
  if (parts.length === 0) return `${total} ${label}.`;
  return `${total} ${label}: ${parts.join(", ")}.`;
}

function isDuplicate(text) {
  const cleaned = text.trim().toLowerCase();
  if (cleaned === "") return false;
  return notes.some((note) => note.text.trim().toLowerCase() === cleaned);
}

function addNote(text, category) {
  const cleaned = text.trim();
  const validCategories = ["personal", "work", "study"];

  if (cleaned.length === 0 || cleaned.length > 200) {
    console.log(`❌ Note rejected: must be 1-200 characters (got ${cleaned.length}).`);
    return false;
  }
  if (!validCategories.includes(category)) {
    console.log(`❌ Note rejected: category must be one of ${validCategories.join(", ")}.`);
    return false;
  }
  if (isDuplicate(text)) {
    console.log(`❌ Note rejected: duplicate note "${cleaned}".`);
    return false;
  }
  const newNote = {
    id: Date.now(),
    text: cleaned,
    category: category,
  };
  notes.push(newNote);
  console.log(`✅ Added: "${newNote.text}" [${newNote.category}]`);
  return true;
}

// --- Tests ---
console.log("--- searchNotes tests ---");
console.log(searchNotes("milk")); // Expected: [{ id: 1, text: "Buy milk and bread", category: "personal" }]
console.log(searchNotes("REVISE")); // Expected: [{ id: 4, text: "Revise JavaScript arrays", category: "study" }]
console.log(searchNotes("xyz")); // Expected: [] (no results - edge case)
console.log(searchNotes("")); // Expected: [] (empty search - edge case)

console.log("\n--- longestNote tests ---");
console.log(longestNote()); // Expected: { id: 3, text: "Email the project report to Grace", category: "work" }
console.log(longestNote().text.length); // Expected: 31

console.log("\n--- countByCategory tests ---");
console.log(countByCategory()); // Expected: { personal: 2, study: 2, work: 1 }
let tempNote = { id: 99, text: "Test work note", category: "work" };
notes.push(tempNote);
console.log(countByCategory()); // Expected: { personal: 2, study: 2, work: 2 } (after adding one)
notes.pop();

console.log("\n--- getSummary tests ---");
console.log(getSummary()); // Expected: "5 notes: 2 personal, 2 study, 1 work."
let backupNotes = [...notes];
notes = [];
console.log(getSummary()); // Expected: "You have no notes yet." (empty - edge case)
console.log(longestNote()); // Expected: null (empty - edge case)
notes = backupNotes;

console.log("\n--- isDuplicate tests ---");
console.log(isDuplicate("Buy milk and bread")); // Expected: true
console.log(isDuplicate(" buy MILK and BREAD ")); // Expected: true (case + spaces ignored)
console.log(isDuplicate("Buy eggs")); // Expected: false
console.log(isDuplicate(" ")); // Expected: false (only spaces - edge case)

console.log("\n--- addNote tests ---");
console.log(addNote(" Buy milk and bread ", "personal")); // Expected: false (duplicate)
console.log(addNote("", "personal")); // Expected: false (empty - edge case)
console.log(addNote("A".repeat(201), "work")); // Expected: false (too long - edge case)
console.log(addNote("Learn Node.js", "hobby")); // Expected: false (invalid category)
console.log(addNote("Learn Node.js basics", "study")); // Expected: true
console.log(addNote(" Prepare meeting agenda ", "work")); // Expected: true (trim test)
console.log(getSummary()); // Expected: "7 notes: 2 personal, 3 study, 2 work."
console.log(`Total notes now: ${notes.length}`); // Expected: 7