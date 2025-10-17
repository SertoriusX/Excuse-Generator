const whoGet = () => {
  let who = ["The dog", "My grandma", "The mailman", "My bird"];

  return who[Math.floor(Math.random() * who.length)];
};

const actionGet = () => {
  let action = ["ate", "peed", "crushed", "broke"];

  return action[Math.floor(Math.random() * action.length)];
};

const whatGet = () => {
  let what = ["my homework", "my phone", "the car"];

  return what[Math.floor(Math.random() * what.length)];
};

const whenGet = () => {
  let when = [
    "before the class",
    "when I was sleeping",
    "while I was exercising",
    "during my lunch",
    "while I was praying",
  ];

  return when[Math.floor(Math.random() * when.length)];
};

const generateExcuse = () => {
  let whoGetFunction = whoGet();
  let actionGetFunction = actionGet();
  let whatGetFunction = whatGet();
  let whenGetFunction = whenGet();
  return `${whoGetFunction} ${actionGetFunction} ${whatGetFunction} ${whenGetFunction}.`;
};

window.onload = () => {
  const letGenerateExcuse = generateExcuse();
  document.getElementById("excuse").textContent = letGenerateExcuse;
};
