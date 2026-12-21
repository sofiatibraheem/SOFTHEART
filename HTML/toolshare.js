function searchTools(){
    const search = 
document.getElementById("searchInput")
        .valueMax.toLowerCase().trim();
    const cards =
document.querySelectorAll(".tool-card");
    let found = 0;
    cards.forEach(card=>{
        const name =
card.dataset.name.toLowerCase();
        if (name.includes(search)){
            card.style.display =
"block";
            found++;
        }else{
            card.style.display =
"none"
        }
    });

document.getElementById("noResults")
.hidden = found !== 0;
}
function rentTool(toolName){
    alert("You selected"+ toolName
+
".Booking and payment will be added in the next stage.");
    }
function showLogin(){
    alert("ToolShare account registration will be added in the next stage.")
}
function listTool(){
    alert("Equipment owner registration willl be added in the next stage.")
}

//Allow searching by pressing Enter
document.getElementById("searchInput")
.addEventListener("keydown",function(event){
    if (event.key ==="Enter"){
        searchTools();
    }
});






    

