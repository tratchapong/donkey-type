const text = "In software development, writing clean and efficient code is essential. A well-structured program not only runs faster but is also easier to maintain. Developers should use meaningful variable names, consistent indentation, and comment their code adequately. Avoid hardcoding values, and instead, use constants or configuration files. Remember to write unit tests to ensure each function behaves as expected. Refactoring code is a continuous process that helps in improving its quality over time. Collaboration with other developers through code reviews can provide valuable feedback and foster a better codebase."
let typed = ""
const nonCharacterKeys = [
  'Shift', 'Control', 'Alt', 'Meta', 'Backspace', 'Escape','Enter', 'Tab',
  'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End', 'PageUp', 'PageDown',
  'F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10', 'F11', 'F12'
];
let isStarted = false
let countDown = 60

const orgText = document.querySelector('.org-text')
const typingText = document.querySelector('.typing-text')
const timerArea = document.querySelector('.timer-area')
const scoreArea = document.querySelector('.score-area')
const startBtn = document.querySelector('.start-btn')
orgText.innerText = text
timerArea.textContent = countDown
startBtn.focus()

let timer1 

startBtn.addEventListener('click', ()=>{
  orgText.style.outline = '2px solid lime'
  typingText.focus()

  timer1 = setInterval(() => {
    countDown -= 1
    timerArea.textContent = countDown
    // typingText.parent.style.outline = '2px solid gold;'
    if (countDown <= 0) {
      typingText.removeEventListener('keypress', checkText)
      clearInterval(timer1)
      let wrongChar = 0
      for (let i = 0; i < typed.length; i++) {
        wrongChar += typed[i] === text[i] ? 0 : 1
      }
      scoreArea.textContent = `
      typing point : ${typed.length}
      wrong point : ${wrongChar}
      your score : ${typed.length - wrongChar}
      WPM : ${countWords(typed)}
    `
      typingText.removeAttribute('contenteditable')
      document.querySelector('.type-area').style.opacity = '0.1'
    }
  }, 1000)
})



typingText.addEventListener('keypress', checkText)

function checkText(e) {
  if(nonCharacterKeys.includes(e.key)) { return }
  typed = typingText.textContent
  let lastChar = e.key
  let charIndex = typed.length
  charIndex = charIndex < 0 ? 0 : charIndex
  // console.log(charIndex)
  let orgChar = text.charAt(charIndex)
  if(lastChar !== orgChar) {
    alert(`original => '${orgChar}'
    you type => '${lastChar}'
    `)
  }
}


function countWords(text) {
  // Use a regular expression to split the string by any whitespace.
  const words = text.split(/\s+/);

  // Return the number of elements in the resulting array.
  return words.length;
}