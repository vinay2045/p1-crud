class theme_ToggleEvent{
    constructor(){
        this.theme_togglebtn = document.querySelector(".theme_toggle")
        this.initialise()

    }

    initialise(){
        this.theme_togglebtn.addEventListener("click", () => this.toggletheme());

        this.loadtheme()
        // this.applytheme()
       
    }
    loadtheme(){
        const savedtheme = localStorage.getItem("theme")
        
        if(savedtheme){

            this.applytheme(savedtheme)
        }else{
            const prefersDark = window.matchMedia("(prefers-color-scheme:dark)").matches;

            this.applytheme(prefersDark ? "dark" :"light")
        }

    }

    applytheme(theme){
        document.documentElement.setAttribute("data-theme" ,theme)
        localStorage.setItem("theme" ,theme)
        this.theme_togglebtn.textContent = theme === "dark" ? " youre in darkmode mode switch to light mode ": "your in lightmode switch to dark mode" 
    }

    toggletheme(){
        const currentTheme = document.documentElement.getAttribute("data-theme") || "light"
        const newtheme = currentTheme === "dark" ? "light" : "dark" 
        this.applytheme(newtheme)

    }

}

document.addEventListener("DOMContentLoaded", () => {
    new theme_ToggleEvent();
  });
  