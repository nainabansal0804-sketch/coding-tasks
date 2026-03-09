// Task 2: Return Unique Elements
// A function that takes two arrays and returns a new array with only unique elements from both

function getUniqueElements(arr1, arr2) {
  const combined = [...arr1, ...arr2];
  const unique = [];

  for (let i = 0; i < combined.length; i++) {
    let isDuplicate = false;
    for (let j = 0; j < combined.length; j++) {
      if (i !== j && combined[i] === combined[j]) {
        isDuplicate = true;
        break;
      }
    }
    if (!isDuplicate) {
      unique.push(combined[i]);
    }
  }

  return unique;
}

// Test
const array1 = [1, 2, 3, 4, 5];
const array2 = [3, 4, 5, 6, 7];
const result = getUniqueElements(array1, array2);
console.log("Unique Elements:", result);
// Expected: [1, 2, 6, 7] — elements that appear in only one of the two arrays
