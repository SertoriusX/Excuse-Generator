let WHO_LIST = ["The dog", "My grandma", "The mailman", "My bird"];
let ACTION_LIST = ["ate", "peed", "crushed", "broke"];
let WHAT_LIST = ["my homework", "my phone", "the car"];
let WHEN_LIST = ["before the class","when I was sleeping","while I was exercising","during my lunch","while I was praying",];
const elementGet = (list) => {
  const elementRandomIndex = [Math.floor(Math.random() * list.length)];
  const element = list[elementRandomIndex];
  return element;
};
const generateExcuse = () => {
  let whoGetFunction = elementGet(WHO_LIST);
  let actionGetFunction = elementGet(ACTION_LIST);
  let whatGetFunction = elementGet(WHAT_LIST);
  let whenGetFunction = elementGet(WHEN_LIST);
  return `${whoGetFunction} ${actionGetFunction} ${whatGetFunction} ${whenGetFunction}.`;
};
window.onload = () => {
  const letGenerateExcuse = generateExcuse();
  document.getElementById("excuse").textContent = letGenerateExcuse;
};
