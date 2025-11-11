
AOS.init();

document.addEventListener("DOMContentLoaded", function(){

    const progressBar = document.querySelectorAll(".progress-bar");

    progressBar.forEach((bar) =>{
        const target = bar.getAttribute('data-bs-target');
        setTimeout(() =>{
            bar.style.width = target + '%';
        },500)
    });


    // 검색
    const searchInput = document.getElementById("searchInput");
    const portfolioItems = document.querySelectorAll(".portfolio-item");

    searchInput.addEventListener("input",function(){
        const searchTerm = this.value.toLowerCase();

        portfolioItems.forEach((item) => {
            const title = item.querySelector("h4").textContent.toLocaleLowerCase();

            if(title.includes(searchTerm)) {
                item.style.display = "block";
            } else {
                item.style.display = "none"
            }
        })
    })


    const filterButttons = document.querySelectorAll(".filter-btn");
    
    filterButttons.forEach((button) => {
        button.addEventListener("click", function () {
            const filter = this.getAttribute("data-filter");;
            portfolioItems.forEach((item) => {
                if(filter === 'all' || item.getAttribute("data-category") === filter) {
                    item.style.display ="block";
                } else{
                    item.style.display ="none";
                }
            })
        })
    })   







})