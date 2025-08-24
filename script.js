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
        
        this.logindata =[
            { id: 1, username : "vinay12", name: "vinay" ,email :"vinay@gmail.com" } ,
            { id: 2, username : "vinay12", name: "vinay" ,email :"vinay@gmail.com" } ,
            { id: 3, username : "vinay12", name: "vinay" ,email :"vinay@gmail.com" } ,
            { id: 4, username : "vinay12", name: "vinay" ,email :"vinay@gmail.com" } ,
            { id: 5, username : "vinay12", name: "vinay" ,email :"vinay@gmail.com" }    
        ]
     
        console.log(logindata);
        this.editmode = false
        this.editid = null
        this.initialise()
    }


    initialise(){

        this.attacheventlisterners()
        this.render()
    }

    
    

    attacheventlisterners(){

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

    }


    deleteThis(id){
        let userdetail = this.logindata.find(data => data.id === id)

        if(userdetail){
        if(confirm(`you really want to delete this ${userdetail.id} ,${userdetail.username} ,${userdetail.name}`)){
            this.logindata = this.logindata.filter(data => data.id !== id)
            this.render()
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

        this.render()
        this.form.reset()
    }

    render(){

        this.container.innerHTML =""

        this.logindata.forEach(item =>{

            let newtodo = document.createElement("div")
            newtodo.className = "newtodo"

            newtodo.innerHTML = `
                <h1>${item.username}</h1>
                <h4>${item.name}</h4>
                <p>${item.email}</p>
                <p>${item.id}</p>
                <button data-id = ${item.id} class="edit" >edit</button>
                <button data-id = ${item.id} class="delete" >delete</button>

            `

            this.container.prepend(newtodo)
        })

    }

    
    


}


document.addEventListener("DOMContentLoaded", () => {
    new todo();   // 👈 create object
});