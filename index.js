window.onload = function () {
  main();
};
function main() {
  let rawInput = prompt(
    `Enter Froyo Flavors Seperated By Commas:`,
    `vanilla,vanilla,vanilla,strawberry,coffee,coffee`
  );
  if (rawInput === null || rawInput === ``) {
    console.log(`Wrong Input!`);

    return;
  }
  let flavors = normalizeInput(rawInput);
  let counts = countFlavors(flavors);
  console.clear();
  console.log(`Your Raw Input:`, rawInput);
  console.log(`Normalized array:`, flavors);
  console.log(`Count of Flavors:`, counts);
}

function normalizeInput(rawInput) {
  if (typeof rawInput !== `string`) {
    return [];
  }
  let result = [];
  let parts = rawInput.split(`,`);
  for (let i = 0; i < parts.length; i++) {
    let part = parts[i];
    part = part.trim();
    if (part !== ``) {
      result.push(part);
    }
  }
  return result;
}

function countFlavors(flavors) {
  let count = {};
  for (let i = 0; i < flavors.length; i++) {
    let flavor = flavors[i];
    if (count[flavor] === undefined) {
      count[flavor] = 1;
    } else {
      count[flavor] = count[flavor] + 1;
    }
  }
  return count;
}
