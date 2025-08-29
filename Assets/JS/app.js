let circles = document.querySelectorAll(".circle"),
light=0;

setInterval(() => {
    changelight();
}, 1000);

function changelight(){
    circles[light].classlist="circle";
    light++;

    if (light>2){
        light=0;

}
const selectlight=circles[light];
selectlight.classlist.add(selectlight.getAttribute("color"));  
}