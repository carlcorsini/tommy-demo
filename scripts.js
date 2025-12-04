window.onload = async () => {
  console.log("hello world");

  const response = await fetch("./db.json");
  db = await response.json();

  console.log("hello world");
  console.log(db);
  // identify the search text field and extract the characters that have been entered
  let searchField = document.querySelector("#servicesSearch");
  // identify the button, and submit a search when the button is clicked
  let submitButton = document.querySelector("#submitSearch");
  let nameField
  let websiteField
  // 1st step return results in console, to verify that search is working propery
  submitButton.addEventListener("click", () => {
    let searchTerm = searchField.value;
    console.log(`this is our Search Term: ${searchTerm}`);
    let results = db.filter((a) => a.name.includes(searchTerm));
    console.log(`results length: ${results.length}`);
    console.log(`first result: ${results[0].name}`);
    // identify results section and append the results
    let resultsSection = document.querySelector("#resultsSection")
    results.forEach(a=> {
        websiteField = document.createElement('a')
        nameField = document.createElement('p')
        nameField.innerHTML = a.name
        websiteField.href = a.website
        websiteField.innerText = a.website
        resultsSection.appendChild(nameField)
        resultsSection.appendChild(websiteField)
    })

  });
  // 2nd step will be to append the results to result cards on the web page
};
