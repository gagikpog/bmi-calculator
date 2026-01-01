import '../css/style.css';

window.showToast = function(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');

  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

window.calculateBMI = function() {
  const age = +document.getElementById('age').value;
  const gender = document.getElementById('gender').value;
  const heightCm = +document.getElementById('height').value;
  const weight = +document.getElementById('weight').value;

  // валидация полей
  if (!age || age < 1 || age > 120 || !heightCm || heightCm < 45 || heightCm > 300 || !weight || weight < 3 || weight > 500) {
    showToast('Пожалуйста, введите корректные значения возраста, роста и веса');
    return;
  }

  const height = heightCm / 100;
  const bmi = weight / (height * height);

  let category = '';
  if (bmi < 18.5) category = 'Дефицит массы тела';
  else if (bmi < 25) category = 'Норма';
  else if (bmi < 30) category = 'Избыточная масса тела';
  else if (bmi < 35) category = 'Ожирение I степени';
  else if (bmi < 40) category = 'Ожирение II степени';
  else category = 'Ожирение III степени';

  const minWeight = 18.5 * height * height;
  const maxWeight = 24.9 * height * height;
  const idealWeight = 22 * height * height;

  const result = document.getElementById('result');
  result.style.display = 'block';

  const quickLabel = category === 'Норма'
    ? 'Показатель в пределах нормы'
    : category.includes('Дефицит')
    ? 'Показатель ниже рекомендуемого диапазона'
    : category.includes('Избыточ')
    ? 'Показатель выше рекомендуемого диапазона'
    : 'Показатель значительно выше нормы';

  const quickColor = category === 'Норма'
    ? '#16a34a'
    : category.includes('Избыточ') || category.includes('Дефицит')
    ? '#d97706'
    : '#dc2626';

  const quickIcon = category === 'Норма'
    ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="10" stroke="#16a34a" stroke-width="2"/><path d="M8 12l2.5 2.5L16 9" stroke="#16a34a" stroke-width="2" fill="none"/></svg>'
    : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="10" stroke="'+quickColor+'" stroke-width="2"/><path d="M12 7v6" stroke="'+quickColor+'" stroke-width="2"/><circle cx="12" cy="16" r="1" fill="'+quickColor+'"/></svg>';

  const qsTemplate = document.getElementById('quick-summary-template');
  const qsNode = qsTemplate.content.cloneNode(true);
  qsNode.querySelector('.quick-icon').innerHTML = quickIcon;
  qsNode.querySelector('.quick-title').textContent = quickLabel;
  qsNode.querySelector('.quick-title').style.color = quickColor;
  qsNode.querySelector('.quick-sub').innerHTML = `Индекс массы тела: <strong>${bmi.toFixed(2)}</strong>`;

  const quickSummary = document.getElementById('quickSummary');
  quickSummary.innerHTML = '';
  quickSummary.appendChild(qsNode);

  document.getElementById('detailedReport').innerHTML = `
    <h3>Ваш персональный результат</h3>
    <p>На основании введённых данных мы рассчитали ваш <strong>индекс массы тела (ИМТ)</strong>. Это ориентировочный медицинский показатель, который помогает оценить, насколько масса тела соответствует росту.</p>
    <p><strong>Как это интерпретировать:</strong><br>Согласно рекомендациям Всемирной организации здравоохранения, ваш результат относится к категории: <strong>${category}</strong>.</p>
    <p><strong>Что это значит для здоровья:</strong><br>${category === 'Норма'
      ? 'Ваш вес находится в здоровом диапазоне. Это говорит о сбалансированном соотношении роста и массы тела. Поддерживайте текущий вес, придерживаясь регулярной физической активности и рационального питания.'
      : category.includes('Дефицит')
      ? 'Масса тела ниже рекомендуемых значений. В ряде случаев это может сопровождаться дефицитом энергии и питательных веществ. Рекомендуется обратить внимание на питание и при необходимости проконсультироваться со специалистом.'
      : category.includes('Избыточ')
      ? 'Масса тела превышает оптимальные значения. Это может повышать нагрузку на сердечно-сосудистую систему и суставы. Даже умеренное снижение веса обычно положительно влияет на самочувствие.'
      : 'Имеются признаки ожирения. В таких случаях важно не откладывать обращение к врачу, чтобы оценить риски и подобрать безопасную стратегию коррекции веса.'}</p>
    <p><strong>Рекомендуемый диапазон веса для вашего роста:</strong><br>${minWeight.toFixed(1)} – ${maxWeight.toFixed(1)} кг.</p>
    <p><strong>Ориентировочный оптимальный вес:</strong><br>Около <strong>${idealWeight.toFixed(1)} кг</strong>.</p>
    <p style="color:#6b7280;font-size:0.9rem">Информация носит справочный характер и не заменяет консультацию врача.</p>
  `;
}

