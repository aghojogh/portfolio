// This is the text my program learns from
var text = "machine learning is the study of algorithms that learn from data. " +
           "a language model reads text and learns which letters come next. " +
           "i am learning pytorch and building small models.";

// counts[a][b] = how many times letter b comes after letter a
var counts = {};

for (var i = 0; i < text.length - 1; i++) {
  var first = text[i];
  var second = text[i + 1];

  if (counts[first] == undefined) {
    counts[first] = {};
  }
  if (counts[first][second] == undefined) {
    counts[first][second] = 0;
  }
  counts[first][second] = counts[first][second] + 1;
}

// gives back the most common next letters, best first
function getNextLetters(letter) {
  var row = counts[letter];
  if (row == undefined) {
    return [];
  }

  var total = 0;
  var list = [];
  for (var key in row) {
    total = total + row[key];
    list.push({ letter: key, count: row[key] });
  }

  for (var j = 0; j < list.length; j++) {
    list[j].percent = Math.round(list[j].count / total * 100);
  }

  list.sort(function (a, b) {
    return b.count - a.count;
  });
  return list;
}

function predict() {
  var input = document.getElementById("myInput").value.toLowerCase();
  var lastLetter = input[input.length - 1];
  var list = getNextLetters(lastLetter);

  if (list.length == 0) {
    document.getElementById("result").innerHTML = "I don't know this letter.";
    return;
  }

  var message = "Next letter guesses: ";
  for (var i = 0; i < list.length && i < 3; i++) {
    var shown = list[i].letter;
    if (shown == " ") {
      shown = "(space)";
    }
    message = message + shown + " " + list[i].percent + "%  ";
  }
  document.getElementById("result").innerHTML = message;
}

function generateText() {
  var result = document.getElementById("myInput").value.toLowerCase();

  for (var i = 0; i < 80; i++) {
    var lastLetter = result[result.length - 1];
    var list = getNextLetters(lastLetter);
    if (list.length == 0) {
      break;
    }
    // pick a random letter, common letters are picked more often
    var random = Math.random() * 100;
    var sum = 0;
    var chosen = list[0].letter;
    for (var j = 0; j < list.length; j++) {
      sum = sum + list[j].percent;
      if (random < sum) {
        chosen = list[j].letter;
        break;
      }
    }
    result = result + chosen;
  }

  document.getElementById("generated").innerHTML = result;
}
