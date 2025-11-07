for(let i = 1; i < 6; i++) {
    let radH1 = document.createElement("h1");
    document.body.append(radH1);
    radH1.innerText = 'Rad ' + i;
    console.log(radH1);

    radH1.style.fontSize = `${(i) * 10}px`;
    radH1.style.background = `hsl(${100 + i * 20}, 90%, 85%)`;
    radH1.style.color = 'blue';
    radH1.style.textAlign = 'center';
}

const listBox = document.createElement("div");//The container with all the lists
document.body.appendChild(listBox);
listBox.classList.add("listBoxStyle");

let list1 = document.createElement("section"); //The first lists container
listBox.appendChild(list1);
list1.classList.add("listStyle");

let list2 = document.createElement("section"); //The seconds lists container
listBox.appendChild(list2);
list2.classList.add("listStyle");

let list3 = document.createElement("section"); //The third lists container
listBox.appendChild(list3);
list3.classList.add("listStyle");

//-----------------------First list in the list container-----------------------
for(let i = 0; i <10; i++) {
    let list1Item = document.createElement("p");
    list1.appendChild(list1Item);
    list1Item.innerText = `${i}`;
    list1Item.style.margin = '0px';

    let bgColor;
    let textColor;

    if(i===4){
        bgColor = 'hsl(240, 71%, 80%)';
        textColor = 'white';
    }
    else if(i%2===0){
        bgColor = 'black';
        textColor = 'white';
    }
    else{
        bgColor = 'white';
        textColor = 'black'; //Not entirely needed, but I want to be consistent
    }

    list1Item.style.backgroundColor = bgColor;
    list1Item.style.color = textColor;
}

//-----------------------Second list in the list container-----------------------
for(let i = 9; i >= 0; i--) {
    let list2Item = document.createElement("p");
    list2.appendChild(list2Item);
    list2Item.innerText = `${i}`;
    list2Item.style.margin = '0px';
    list2Item.style.display = 'flex';
    list2Item.style.justifyContent = 'center'

    let bgColor;
    let textColor;

    if(i===8){
        bgColor = 'hsl(240, 71%, 80%)';
        textColor = 'white';
    }
    else if(i%2===0){
        bgColor = 'black';
        textColor = 'white';
    }
    else{
        bgColor = 'white';
        textColor = 'black'; //Not entirely needed, but I want to be consistent
    }

    list2Item.style.backgroundColor = bgColor;
    list2Item.style.color = textColor;
}

//-----------------------Third list in the list container-----------------------
const numbers = ['ett', 'två', 'tre', 'fyra', 'fem', 'sex', 'sju', 'åtta', 'nio', 'tio'];
for(let i = 0; i < numbers.length; i++) {
    let list3Item = document.createElement("p");
    list3.appendChild(list3Item);
    list3Item.innerText = `${numbers[i]}`;
    list3Item.style.margin = '0px';
    list3Item.style.display = 'flex';
    list3Item.style.justifyContent = 'flex-end';

    let bgColor;
    let textColor;

    if(numbers[i]==='sex'){
        bgColor = 'hsl(240, 71%, 80%)'
        textColor = 'white'
    }
    else if(i%2===0){
        bgColor = 'black';
        textColor = 'white'
    }
    else{
        bgColor = 'white'
        textColor = 'black' //Not entirely needed, but I want to be consistent
    }

    list3Item.style.backgroundColor = bgColor;
    list3Item.style.color = textColor;
}