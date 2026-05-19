const div1 = document.createElement("div");
const div2 = document.createElement("div");
const ol = document.createElement("ol");
const ul = document.createElement("ul");




for(let i =0; i < 3; i++){
const li1 = document.createElement("li");
ol.appendChild(li1)
}

div1.appendChild(ol);
document.body.appendChild(div1);

for(let i =0; i < 3; i++){
const li2 = document.createElement("li");
ul.appendChild(li2)
}

div2.appendChild(ul);
document.body.appendChild(div2);

