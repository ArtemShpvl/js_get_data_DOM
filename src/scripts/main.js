'use strict';

const populationList = document.querySelectorAll('.population');
let count = 0;

const populationSum = [...populationList].reduce((acc, el) => {
  count++;

  const cleanNumber = el.textContent.replace(/,/g, '');

  return acc + parseFloat(cleanNumber);
}, 0);

const populationAver = Math.round(populationSum / count);

const totalPopulation = document.querySelector('.total-population');

totalPopulation.innerHTML = populationSum;

const averagePopulation = document.querySelector('.average-population');

averagePopulation.innerHTML = populationAver;
