
// window.addEventListener('keydown', writeDown)
// function writeDown(e){
//   let key = document.querySelector(`.key[data-key = ${e.keyCode}]`);
//   let pressedKey = String.fromCharCode(e.keyCode);

// }
let display = document.querySelector('.display');
// display.addEventListener()
btns = document.querySelectorAll(".main button");
btns.forEach(btn => {btn.addEventListener('click',handleButtonClick)});

    function handleButtonClick(e){
    // what is clicked must be displayed in the input bar
    // return display.value ; e.target.textContent
    let buttonValue = e.target.textContent
     if(buttonValue == 'C'){
       display.value = ''
       return
     }
     if(buttonValue == 'X'){
       display.value = display.value.slice(0,-1)
       return
     }
     if(buttonValue == '='){
      return calculate()
     }

          display.value += buttonValue
  };

let equate = document.querySelector('#equate');

equate.addEventListener('click',calculate)
function calculate(e){
  let store = []
  let currentNumber = ''
  let operators = ['+', '-','*','/']
  
  for(let i = 0; i < display.value.length; i++) {
    let char = display.value[i]
    if(char >= '0' && char <= '9' || char == '.'){
      if(char === '.' && currentNumber.includes('.')){
        continue
      }
      currentNumber += char;
    }else if(char == '-' && (i == 0 || operators.includes(display.value[i -1]))){
      currentNumber += char;
    }
    else if(operators.includes(char)){
      if(currentNumber != ''){
        currentNumber = Number(currentNumber)
        store.push(currentNumber)
        currentNumber = ''
        store.push(char)
      }
    }
  }
  if(currentNumber != ''){
    currentNumber = Number(currentNumber)
    store.push(currentNumber) 
  }

  for(i = 0;i<store.length;i++){
    let left = store[i-1]          
    let right = store[i+1]
          if(store[i] == '*' || store[i] == '/'){
          let result = '';
          if(store[i] == '*'){ 
            result = left * right
          }else if(store[i] == '/'){
           result =  left / right
          }
        store.splice(i-1,3,result)
        i=0;
        }
      }
   for(let i = 0;i<store.length;i++){  
        if(store[i] == '+' || store[i] == '-'){
         let left = store[i-1]          
        let right = store[i+1]
      let result = '';

          if(store[i] == '+') {
            result = left + right
          }else if(store[i] == '-'){
             result = left - right
        }
        store.splice(i-1,3,result)
          i=0;
        }
      }
      display.value = store[0]
    }