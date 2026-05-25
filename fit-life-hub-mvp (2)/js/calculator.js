/**
 * FitLife Hub - BMR Calculator
 * Calculates Basal Metabolic Rate and daily calorie needs
 */

document.addEventListener('DOMContentLoaded', function() {
  const bmrForm = document.getElementById('bmr-form');
  const resultsCard = document.getElementById('results-card');

  if (bmrForm) {
    bmrForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const weight = parseFloat(document.getElementById('weight').value);
      const height = parseFloat(document.getElementById('height').value);
      const age = parseInt(document.getElementById('age').value);
      const gender = document.getElementById('gender').value;
      const activity = parseFloat(document.getElementById('activity').value);

      // Calculate BMR using Mifflin-St Jeor Equation
      let bmr;
      if (gender === 'male') {
        bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;
      } else {
        bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161;
      }

      // Calculate TDEE (Total Daily Energy Expenditure)
      const tdee = bmr * activity;

      // Calculate weight loss and gain goals (500 calorie deficit/surplus)
      const weightLoss = tdee - 500;
      const weightGain = tdee + 500;

      // Display results
      document.getElementById('bmr-result').textContent = Math.round(bmr).toLocaleString();
      document.getElementById('tdee-result').textContent = Math.round(tdee).toLocaleString();
      document.getElementById('loss-result').textContent = Math.round(weightLoss).toLocaleString();
      document.getElementById('gain-result').textContent = Math.round(weightGain).toLocaleString();

      // Show results card with animation
      resultsCard.style.display = 'block';
      resultsCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }
});
