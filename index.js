let myLeads = []
const inputEl = document.getElementById("input-el")
const inputBtn = document.getElementById("input-btn")
const ulEl = document.getElementById("ul-el")
// Store the delete button in a deleteBtn variable
const deleteBtn = document.querySelector('#delete-btn');
const tabBtn = document.querySelector('#tab-btn');


let leadsFromLocalStorage = JSON.parse(localStorage.getItem('myLeads'));
// Check if leadsFromLocalStorage is truthy
// If so, set myLeads to its value and call renderLeads()
if(leadsFromLocalStorage){
    myLeads = leadsFromLocalStorage;
    render(myLeads);
}



tabBtn.addEventListener("click", function(){    
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs){
        myLeads.push(tabs[0].url)
        localStorage.setItem("myLeads", JSON.stringify(myLeads) )
        render(myLeads)
    })

    // myLeads.push(tabs[0].url)
    //     localStorage.setItem("myLeads", JSON.stringify(myLeads) )
    //     render(myLeads)
})


function render(leads) {
    let listItems = ""
    for (let i = 0; i < leads.length; i++) {
        // Refactor the code below to use a template string
        listItems += `<li><a target='_blank' href="${leads[i]}">${leads[i]}</a></li>`;
    }
    ulEl.innerHTML = listItems  
}

// Listen for double clicks on the delete button (google it!)
deleteBtn.addEventListener('dblclick', function(){
    localStorage.clear();
    myLeads = [];
    render(myLeads)
})
// When clicked, clear localStorage, myLeads, and the DOM


inputBtn.addEventListener("click", function() {
    myLeads.push(inputEl.value)
    inputEl.value = ""
    localStorage.setItem('myLeads', JSON.stringify(myLeads));
    render(myLeads)
})

