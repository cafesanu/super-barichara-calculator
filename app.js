let numbersAndSymbols = []
let dots = ""

function isNumber(str) {
  return typeof str === "string" &&
         str.trim() !== "" &&
         !isNaN(str);
}

function evaluateFlatExpression(tokens) {
    console.log(tokens);
    
  let result = parseFloat(tokens[0]);

  for (let i = 1; i < tokens.length; i += 2) {
    const operator = tokens[i];
    const next = parseFloat(tokens[i + 1]);

    switch (operator) {
      case "÷":
        result /= next;
        break;
      case "×":
        result *= next;
        break;
      case "+":
        result += next;
        break;
      case "−":
        result -= next;
        break;
      default:
        throw new Error(`Unsupported operator: ${operator}`);
    }
  }

  return result;
}

const mathTable = {
    "÷": () => {
        finalResult = Number(firstNumber) / Number(secondNumber);
    },
    "×": () => {
        finalResult = Number(firstNumber) * Number(secondNumber);
    },
    "+": () => {
        finalResult = Number(firstNumber) + Number(secondNumber);
    },
    "−": () => {
        finalResult = Number(firstNumber) - Number(secondNumber);
    },
}

const isMathSymbol = (symbol) => {
    return ["÷", "×", "+", "−"].includes(symbol)
}

document.querySelectorAll("td").forEach((td) => {
    td.addEventListener("click", () => {
        let error = false
        let content = td.textContent;
        let last = numbersAndSymbols.at(-1)
        if (last === undefined && !isNumber(content) ) {
            error = true;
        }

        let result;
        if(!error) {
            if (isMathSymbol(content) && isMathSymbol(last)) {
                numbersAndSymbols.pop()
                numbersAndSymbols.push(content)
            } else if(isMathSymbol(content)) {
                numbersAndSymbols.push(content)
            } else if (isNumber(content)) {
                let num = isMathSymbol(last) ? "" : numbersAndSymbols.pop() || "";

                num += content;
                numbersAndSymbols.push(num)
            } else if (content === "AC") {
                numbersAndSymbols = []
            } else if (content === "=") {
                result = evaluateFlatExpression(numbersAndSymbols)
            } else if (content === ".") {
                let num = isMathSymbol(last) ? "0" : numbersAndSymbols.pop() || "0";

                num += content;
                numbersAndSymbols.push(num)
            } 
        }


        let resultDiv = document.querySelector(".result");
        if (resultDiv) {
            if(result || result === 0) {
                resultDiv.textContent = result;
                return
            }

            resultDiv.textContent = ""

            numbersAndSymbols.forEach((n) => {
                resultDiv.textContent += ` ${n}`;
            })
        }
    });
});

const deleteLastNumber = () => {
    let last = numbersAndSymbols.at(-1);

    if(isNumber(last)) {
        let newLast = last.slice(0, -1);

        numbersAndSymbols.pop()
        numbersAndSymbols.push(newLast)

        let resultDiv = document.querySelector(".result");
        if (resultDiv) {
            resultDiv.textContent = ""

            numbersAndSymbols.forEach((n) => {
                resultDiv.textContent += ` ${n}`;
            })
        }

    }
}

const addDot = () => {
    dots += ".";

    let resultDotDiv = document.querySelector(".dots");

    if(resultDotDiv) {
        resultDotDiv.textContent = dots
    }
}