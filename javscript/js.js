let listNames = [""];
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
      listNames[i] +
      '<button class="deleterButton" onclick="deleteOutOfTable(' +
      i +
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
  let eingabeFeldf = document.getElementById("fname");
  let eingabeFeldl = document.getElementById("lname");
  listNames.push(eingabeFeldf.value + " " + eingabeFeldl.value);
  if (eingabeFeldf.value.trim() === "" || eingabeFeldl.value.trim() === ""){
    output.innerHTML += 'doesnt work without a proper name' + '<br>'
    return;
  }
  printButton1();
  eingabeFeldf.value = "";
  eingabeFeldl.value = "";

}

//button for selected name
function buttonForSelectedName() {
  let select = document.getElementById("names");
  select.innerHTML = "";

  for (let i = 0; i < listNames.length; i++) {
    let option = document.createElement("option");
    option.value = listNames[i];
    option.textContent = listNames[i];
    select.appendChild(option);
  }
}

//count button
function countWords() {
  output.innerHTML += "There are " + listNames.length + " names in your list";
}
