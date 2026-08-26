let btn = document.querySelector('button');
let input = document.querySelector('input');
let ul = document.querySelector('ul');
btn.addEventListener("click", function(){
    let li = document.createElement('li');

    li.innerText = input.value;
    input.value="";
    ul.append(li);
    let deltbtn = document.createElement('button');
    deltbtn.classList.add("delete");
    deltbtn.innerText = "Delete";
    li.appendChild(deltbtn);
});

ul.addEventListener("click",function(event){
    if(event.target.nodeName == "BUTTON"){
        let par = event.target.parentElement;
        par.remove();
    }
})

// let delbtns = document.querySelectorAll(".delete");
// for(delbtn of delbtns){
//     delbtn.addEventListener("click", function(){

//         let parent = this.parentElement;
//         parent.remove();
//     });
// }