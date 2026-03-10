let items = JSON.parse(localStorage.getItem("lostItems")) || [
    { name:"Laptop", category:"electronics", found:false },
    { name:"Notebook", category:"books", found:false },
    { name:"ID Card", category:"documents", found:false }
];

const box = document.getElementById("itemsBox");
const foundBox = document.getElementById("foundBox");
const search = document.getElementById("search");
const filter = document.getElementById("categoryFilter");
const newItem = document.getElementById("newItem");
const newCategory = document.getElementById("newCategory");
const addBtn = document.getElementById("addBtn");

function save(){
    localStorage.setItem("lostItems", JSON.stringify(items));
}

function showItems(){
    box.innerHTML = "";
    foundBox.innerHTML = "";

    const text = search.value.toLowerCase();
    const cat = filter.value;

    items.forEach((item,index)=>{

        // search filter
        if(!item.name.toLowerCase().includes(text)) return;

        // category filter
        if(cat !== "all" && item.category !== cat) return;

        if(item.found){
            foundBox.innerHTML += `
                <div class="card found">
                    ${item.name} (${item.category})
                </div>
            `;
        }else{
            box.innerHTML += `
                <div class="card">
                    ${item.name} (${item.category})
                    <button onclick="markFound(${index})">
<img src="../assets/icons/found.png" width="18">
</button>

<button onclick="deleteItem(${index})">
<img src="../assets/icons/delete.png" width="18">
</button>


                </div>
            `;
        }
    });
}

showItems();

search.addEventListener("keyup", showItems);
filter.addEventListener("change", showItems);

// add new item
addBtn.addEventListener("click", ()=>{

    if(newItem.value.trim()==""){
        alert("Enter item");
        return;
    }

    items.push({
        name:newItem.value,
        category:newCategory.value,
        found:false
    });

  save();
newItem.value="";
filter.value = "all";   // reset filter
showItems();

});

// mark found
function markFound(i){
    items[i].found = true;
    save();
    showItems();
}

// delete
function deleteItem(i){
    items.splice(i,1);
    save();
    showItems();
}
