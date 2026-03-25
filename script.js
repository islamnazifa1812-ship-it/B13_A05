console.log("hello");
let currentTab = "all";
const tabActive = ["bg-blue-600","text-white"];
const tabInactive = ["text-gray-600"];


function switchTab(tab) {
  console.log(tab);
  const tabs = ["all", "open", "closed"];
  for (const t of tabs) {
    const tabName = document.getElementById("tab-" + t);
    if (t === tab) {
      tabName.classList.remove(...tabInactive);
      tabName.classList.add(...tabActive);
    }else{
      tabName.classList.remove(...tabActive);
      tabName.classList.add(...tabInactive);
    }
  }
}


const cardsContainer = document.getElementById("cardsContainer");
const loadingSpinner = document.getElementById("loadingSpinner");


function showLoading() {
  loadingSpinner.classList.remove("hidden");
  cardsContainer.innerHTML = "";
}
function hideLoading() {
  loadingSpinner.classList.add("hidden");
}


async function loadCards() {
  showLoading();
    const res = await fetch("https://phi-lab-server.vercel.app/api/v1/lab/issues");
    const info = await res.json();
    displayCards(info.data);
     hideLoading();
}

function displayCards(issues) {
    console.log(issues);
    issues.forEach((issue)=> {
        console.log(issue);

        let borderStyle = "" ;
        let priorityStyle = "" ;
        if ((issue.priority === "high")) {
          priorityStyle = "text-red-500 bg-red-100";
          borderStyle = " border-t-green-500";
        } else if(issue.priority === "medium"){
          priorityStyle = "text-orange-500 bg-orange-100";
          borderStyle = " border-t-green-500";
        } else if (issue.priority === "low") {
          priorityStyle = "text-[#9CA3AF] bg-gray-100";
          borderStyle = " border-t-[#A855F7]";
        }
            
  
         let labelsHTML = "";

issue.labels.forEach(label => {
  let color = "bg-gray-200 text-gray-800";
  let icon = "";

  if (label === "enhancement") {
    color = "border border-green-300 text-green-500 bg-green-100 rounded-full";
  } 
  else if (label === "good first issue") {
    color = "border border-blue-300 text-blue-500 bg-blue-100 rounded-full";
  } 
  else if (label === "documentation") {
    color = "border border-yellow-300 text-yellow-500 bg-yellow-100 rounded-full";
  } 
  else if (label === "bug") {
    color = "border border-red-300 text-red-500 bg-red-100 rounded-full";
    icon = '<img src="assets/Vector.svg" alt="">';
  } 
  else if (label === "help wanted") {
    color = " border border-orange-300 text-orange-500 bg-orange-100 rounded-full";
    icon = '<img src="assets/Vector (1).svg" alt="">';
  }

  labelsHTML += `
    <span class="px-2 py-1 text-xs rounded mr-2 inline-flex items-center gap-1 ${color}">
      ${icon}${label.toUpperCase()}
    </span>
  `;
});



        const card = document.createElement("div");
        card.className = `bg-white p-5 rounded-xl  shadow-sm rounded-xl border-t-4 ${borderStyle}   `;
        card.innerHTML = `<!-- top section -->
  <div class="flex justify-between items-center">

    <div ></div>

    <span class="px-3 py-1 text-xs font-semibold ${priorityStyle} rounded-full">
      ${issue.priority.toUpperCase()}
    </span>

  </div>

  <!-- title -->
  <h3 class="mt-4 text-lg font-semibold text-gray-800 ">
    ${issue.title}
  </h3>

  <!-- description -->
  <p class="mt-2 text-sm text-gray-500 line-clamp-2 ">
    ${issue.description}
  </p>

  <!-- tags -->
 <div class="mt-2 flex flex-wrap gap-2">
    ${labelsHTML}
  </div>

  <!-- footer -->
  <div class="mt-4 text-xs text-gray-400">
    <p>#${issue.id} ${issue.author}</p>
    <p>1/15/2024</p>
  </div>`;
        cardsContainer.appendChild(card);
        
    })
}
loadCards();