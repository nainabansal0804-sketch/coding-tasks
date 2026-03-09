// task 2
function findSecondLargest(arr) {
  let largest = -Infinity;
  let secondLargest = -Infinity;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > largest) {
      secondLargest = largest;
      largest = arr[i];
    } else if (arr[i] > secondLargest && arr[i] !== largest) {
      secondLargest = arr[i];
    }
  }

  if (secondLargest === -Infinity) {
    console.log("No second largest number found.");
    return null;
  }

  console.log("Second Largest Number:", secondLargest);
  return secondLargest;
}

// Test with the given array
const numbers = [23, 45, 67, 89, 12, 90, 44];
findSecondLargest(numbers);
