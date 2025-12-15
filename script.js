const input = document.getElementById('dataInput');
const display = document.querySelector('.display');
const submitBtn = document.querySelector('.submitBtn');

const savename = localStorage.geItem('name');
if(savename){
    display.innerHTML = `You are: ${'name'}`
}

submitBtn.addEvenetListener('click', ()=>{
    const useinput = input.value;
    localStorage.setItem('name',userinput);
    input.value = '';
    display.innerHTML = `You are: ${userinput}`;
})