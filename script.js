console.log("hello");

const cardsContainer = document.getElementById("cardsContainer");

async function loadCards() {
    const res = await fetch("https://phi-lab-server.vercel.app/api/v1/lab/issues");
    const info = await res.json();
    displayCards(info.data);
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


        const card = document.createElement("div");
        card.className = `bg-white p-5 rounded-xl  shadow-sm rounded-xl border-t-4 ${borderStyle}   `;
        card.innerHTML = `<!-- top section -->
  <div class="flex justify-between items-center">

    <div ></div>

    <span class="px-3 py-1 text-xs font-semibold ${priorityStyle} rounded-full">
      ${issue.priority}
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
  <div class="mt-4 flex gap-2">

    <div class="flex gap-0.5 justify-center items-center px-3 py-1 text-xs font-medium border border-red-300 text-red-500 bg-red-100 rounded-full">
        <span><img src="./assets/Vector.svg" alt=""></span>
    <span >BUG</span>
    </div>
     <div class="flex gap-0.5 justify-center items-center border border-orange-300 px-3 py-1 text-xs font-medium text-orange-500 bg-orange-100 rounded-full">
        <span><img src="./assets/Vector (1).svg" alt=""></span>
    
        <span >HELP WANTED</span>
    

     </div>
    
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