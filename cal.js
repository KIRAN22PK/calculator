let s='';
let dis=document.getElementById('h1');
let last=document.getElementById('last')
function display(val){
    s+=val;
    document.getElementById('h1').textContent+=val;
}
function result(){
    console.log(s);
    s=eval(s);
    dis.textContent=s;
}
function cleared(){
    s='';
    console.log('cleared'+s);
    document.getElementById('h1').textContent='';
}
last.addEventListener('click',function(){
    s=s.slice(0,s.length-1);
    console.log(s);
    dis.textContent=s;

})