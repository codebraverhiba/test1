document.querySelectorAll("#nav a").forEach(link => {
    link.addEventListener("mouseover",navfunc)
    link.addEventListener("mouseout",outfunc)
});
function navfunc(){
    x=this;
    x.style.color="pink";
    x.style.fontSize="25px";
}
function outfunc(){
     x=this;
    x.style.color="";
    x.style.fontSize="";
}
window.addEventListener("load",function(){
    var loader =this.document.getElementById("preloader");
    loader.style.display="none";
})