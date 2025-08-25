class todo{
    constructor(){
        this.usernameinput = document.querySelector(".username")
        this.nameinput = document.querySelector(".name")
        this.emailinput = document.querySelector(".email")
        this.form = document.querySelector(".form")
        this.editbtn = document.querySelector(".editbtn")
        this.deletebtn = document.querySelector(".deletebtn")
        this.container = document.querySelector(".container")
        this.search = document.querySelector(".search")
        this.modalbtn = document.querySelector(".modalbtn")
        this.modal = document.querySelector(".modal")
        this.closebtn = document.querySelector(".closebtn")
        this.themeToggleBtn = document.querySelector(".theme-toggle");        this.logindata =[
            { id: 1, username : "vinay12", name: "vinay" ,email :"vinay@gmail.com" } ,
            { id: 2, username : "vinay12", name: "vinay" ,email :"vinay@gmail.com" } ,
            { id: 3, username : "vinay12", name: "vinay" ,email :"vinay@gmail.com" } ,
            { id: 4, username : "vinay12", name: "vinay" ,email :"vinay@gmail.com" } ,
            { id: 5, username : "vinay12", name: "vinay" ,email :"vinay@gmail.com" }    
        ]
        this.filteredData = [...this.logindata];
        console.log(this.logindata);
        this.editmode = false
        this.editid = null
        this.initialise()
    }


    initialise(){

        this.attacheventlisterners()
        this.loadThemePreference();
        this.render()
    }

    
    

    attacheventlisterners(){

        this.search.addEventListener("input", this.debounce((e) => this.handleSearch(e.target.value), 300));
        this.form.addEventListener( "submit" ,(e)=>this.addtodo(e))

        this.container.addEventListener("click", (e) => {
            if (e.target.classList.contains("edit")) {
              let id = parseInt(e.target.dataset.id ) // get that task's id
              this.editThis(id)
            }
            if (e.target.classList.contains("delete")) {
              let id = parseInt(e.target.dataset.id)
              this.deleteThis(id)
        }  
    
    })
    this.themeToggleBtn.addEventListener("click", () => this.toggleTheme());
        this.modalbtn.addEventListener("click",() => this.modal.style.display = "block"  )
        this.closebtn.addEventListener("click",() => this.modal.style.display = "none"  )
        window.addEventListener("click", (e) => {
            if (e.target === this.modal) {
              this.modal.style.display = "none";
            }
          });
          
          // Close with Escape key
          window.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && this.modal.style.display === "block") {
              this.modal.style.display = "none";
            }
          });
    }


    handleSearch(query) {
        console.log("Searching for:", query); 
        query = query.toLowerCase();
        console.log("Searching for:", query);
        this.filteredData = this.logindata.filter(
            (item) =>
            item.username.toLowerCase().includes(query) ||
            item.id.toString().toLowerCase().includes(query) ||
            item.email.toLowerCase().includes(query) ||
            item.name.toLowerCase().includes(query)
        );
        this.render();
    }

    debounce(fn, delay) {
        let timeout;
        return (...args) => {
            clearTimeout(timeout);
            timeout = setTimeout(() => fn(...args), delay);
        };
    }

    editThis(id){

        let userdetail = this.logindata.find(data => data.id === id)

        if(userdetail){

            this.usernameinput.value = userdetail.username
            this.emailinput.value = userdetail.email
            this.nameinput.value = userdetail.name

            this.editid = id

            this.editmode = true
            this.render()
        }

        if (!userdetail) {
            alert("User not found for editing!");
            return;
        }

    }


    deleteThis(id){
        let userdetail = this.logindata.find(data => data.id === id)

        if(userdetail){
        if(confirm(`you really want to delete this ${userdetail.id} ,${userdetail.username} ,${userdetail.name}`)){

            this.logindata = this.logindata.filter(data => data.id !== id)
            this.filteredData = [...this.logindata];
            this.render()
            this.form.reset()
        }
        
        if (!userdetail) {
            alert("User not found for editing!");
            return;
        }
    }
    }

    addtodo(e){

        e.preventDefault()

        let uname = this.usernameinput.value.trim()
        let name = this.nameinput.value.trim()
        let uemail = this.emailinput.value.trim()

        if (!uname || !name || !uemail) return 

        if(this.editmode){

            let userdetail = this.logindata.find(data => data.id === this.editid)

            if(userdetail){

                userdetail.email = uemail
                userdetail.name = name
                userdetail.username = uname
            }

            this.editmode = false

            this.editid = null

        }else{
            let newuser = {
                id : Date.now() ,
                username : uname ,
                name : name ,
                email : uemail

            }
            this.logindata.push(newuser)
        }
        this.filteredData = [...this.logindata];
        this.render()
        this.form.reset()
    }

    escapeHTML(str) {
        return str.replace(/[&<>'"]/g, (char) =>
            ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[char])
        );
        }

    render(){

        this.container.innerHTML =""

        if (this.filteredData.length === 0) {
            const noDataMsg = document.createElement("p");
            noDataMsg.textContent = "No users found.";
            noDataMsg.style.textAlign = "center";
            noDataMsg.style.color = "#888";
            this.container.appendChild(noDataMsg);
            return;
        }

        let fragment = document.createDocumentFragment()
        this.filteredData.forEach(({ id, name, username, email }) =>{

            let newtodo = document.createElement("div")
            newtodo.className = "newtodo"

            newtodo.innerHTML = `
                <h1>${this.escapeHTML(username)}</h1>
                <h4>${this.escapeHTML(name)}</h4>
                <p>${this.escapeHTML(email)}</p>
                <p>${id}</p>
                <button data-id = ${id} class="edit" >edit</button>
                <button data-id = ${id} class="delete" >delete</button>

            `
            fragment.appendChild(newtodo)
        })

        this.container.prepend(fragment)

    }

    loadThemePreference() {
        const savedTheme = localStorage.getItem("theme");
        if (savedTheme) {
          this.applyTheme(savedTheme);
        } else {
          // Default to system preference
          const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
          this.applyTheme(prefersDark ? "dark" : "light");
        }
      }
    
      applyTheme(theme) {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);
        // this.themeToggleBtn.textContent = theme === "dark" ? "Light Mode" : "Dark Mode";
      }
    
      toggleTheme() {
        const currentTheme = document.documentElement.getAttribute("data-theme") || "light";
        const newTheme = currentTheme === "dark" ? "light" : "dark";
        this.applyTheme(newTheme);
      }
    
    


}


document.addEventListener("DOMContentLoaded", () => {
    new todo();   // 👈 create object
});