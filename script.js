const buttons = document.querySelector(".buttons");
const screen = document.querySelector(".screen");
const clickSound = new Audio("clicksound.mp3");


let firstNumber = "";
let secondNumber = "";
let operator = "";
let waitingForSecondNumber = false;



const layout = [
    ["AC","%","/","<*)"],
    ["7","8","9","*"],
    ["4","5","6","-"],
    ["1","2","3","+"],
    ["00","0",".","="]
];

 function playClick(){
            clickSound.currentTime = 0;
            clickSound.play();
  };


layout.forEach(row => {
    row.forEach(value => {
        
        const button = document.createElement("button");
        button.textContent = value;
        button.addEventListener("click",()=>{
            
            playClick();
           


            if(value==="="){
                secondNumber = screen.textContent;

                let answer;
                switch(operator){
                    case "+":
                       answer = Number(firstNumber)+ Number(secondNumber);
                       break;
                    
                    case "-":
                       answer = Number(firstNumber)- Number(secondNumber);
                       break;

                    case "*":
                       answer = Number(firstNumber)* Number(secondNumber);
                       break;
                    
                    case "/":
                       answer = Number(firstNumber)/ Number(secondNumber);
                       break;

                    case "%":
                       answer = Number(firstNumber)% Number(secondNumber);
                       break;
                }
                screen.textContent = answer;
            }
            
            else if(value==="+"){
                firstNumber = screen.textContent;
                operator = "+";
                waitingForSecondNumber = true;
            }
                else if(value==="-"){
                firstNumber = screen.textContent;
                operator = "-";
                waitingForSecondNumber = true;
            }
                else if(value==="*"){
                firstNumber = screen.textContent;
                operator = "*";
                waitingForSecondNumber = true;
            }
                else if(value==="/"){
                firstNumber = screen.textContent;
                operator = "/";
                waitingForSecondNumber = true;
            }
                 else if(value==="%"){
                firstNumber = screen.textContent;
                operator = "%";
                waitingForSecondNumber = true;
            }
                else if(value==="AC"){
                screen.textContent = "0"
               
            }
                else if(value==="<*)"){
                screen.textContent = screen.textContent.slice(0, -1);
                
            }
                
            
           else{

             if(waitingForSecondNumber){
                screen.textContent = value;
                waitingForSecondNumber = false
             }
                else if(screen.textContent==="0"){
                     screen.textContent = value;
                 }else if(screen.textContent==="00"){
                     screen.textContent = value;
                 }else if(screen.textContent==="."){
                     screen.textContent = value;
                 }
                 
                 else{
                     screen.textContent += value;
                 }
           }
            

            
            

        });
        buttons.appendChild(button);
    });
    
});

