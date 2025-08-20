const inventory = ElmCreate("p", "inventory", world);
const slots = ElmCreate("p", "slots", inventory);
const amounts = ElmCreate("p", "amounts", inventory);
const slotCaret = ElmCreate('p', "slot-caret", inventory, "<");
//
const invSize = 6;
let currSlot = 0;
for (let i = 0; i < invSize; i++) {
    ElmCreate("span", null, slots, 0);
    ElmCreate("span", null, amounts, 0);
}
//
slots.children[0].innerText = "P";
slots.children[0].style.color = "orange";
amounts.children[0].innerText = 8;

slots.children[1].innerText = "A";
slots.children[1].style.color = "orange";
amounts.children[1].innerText = 8;

slots.children[5].innerText = "D";
slots.children[5].style.color = "red";
amounts.children[5].innerText = 9;
//
SlotPicker();
function SlotPicker(){
    window.addEventListener("keydown",(e)=>{
    if(!isNaN(parseInt(e.key)) && parseInt(e.key) < invSize + 1){
        slotCaret.style.marginTop = `${(parseInt(e.key) - 1) * 30}px`;
        currSlot = (parseInt(e.key) - 1);
      }
    });
}
//
/* const exceeds10 = checkIfAnyChildExceeds(amounts, 9);
console.log(exceeds10);

const exceeds100 = checkIfAnyChildExceeds(amounts, 99);
console.log(exceeds100);

const exceeds1000 = checkIfAnyChildExceeds(amounts, 999);
console.log(exceeds1000);
//
function checkIfAnyChildExceeds(parent, threshold) {
  if (!parent) return false;

  const children = parent.children;

  return Array.from(children).some(child => {
    const value = parseFloat(child.innerText);
    return !isNaN(value) && value > threshold;
  });
} */