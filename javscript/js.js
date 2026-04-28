let listNames = ["Tobias"];
const output = document.getElementById("output");

//test print
//for (let i = 0; i < listNames.length; i++) {
//console.log(listNames[i]);
//output.innerHTML += listNames[i];
//}

// print button
function printButton1() {
  output.innerHTML = "";
  for (let i = 0; i < listNames.length; i++) {
    output.innerHTML +=
      listNames[i] + nameInputs
      '<button onclick="deleteOutOfTable(' +
      i  
      ')">delete this </button>' +
      "<br>";
  }
}

//delete button
function deleteOutOfTable(index) {
  listNames.splice(index, 1);
  printButton1();
}

//clear output button
function clearOutput() {
  output.innerHTML = "";
}

// input field for names

function nameInputs() {
  let eingabeFeld = document.getElementById("fname");
  listNames.push(eingabeFeld.value);
  printButton1();
  eingabeFeld.value = "";
}
