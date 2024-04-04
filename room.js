// Добавление новой комнаты с полями для ввода размеров и кнопкой удаления
const addAreaBtn = document.querySelector('.add-area');
const roomsWrapper = document.querySelector('.rooms-wrapper');
addAreaBtn.onclick = () => {
    let delButton = document.createElement('button');
    delButton.classList.add('delButton');
    delButton.innerText = 'X';
  
    let newRoom = document.createElement('li');
    newRoom.classList.add('new-area');
    let roomLength = document.createElement('input');
    roomLength.type = 'text';
    roomLength.classList.add('length-input');
    let lengthLabel = document.createElement('span');
    lengthLabel.classList.add('input-label');
    lengthLabel.innerHTML = 'Длина';
    let lengthWrapper = document.createElement('div');
    lengthWrapper.classList.add('length-measurement');
    lengthWrapper.appendChild(roomLength);
    lengthWrapper.appendChild(lengthLabel);
  
    let roomWidth = document.createElement('input');
    roomWidth.type = 'text';
    roomWidth.classList.add('width-input');
    let widthLabel = document.createElement('span');
    widthLabel.classList.add('input-label');
    widthLabel.innerHTML = 'Ширина';
    let widthWrapper = document.createElement('div');
    widthWrapper.classList.add('width-measurement');
    widthWrapper.appendChild(roomWidth);
    widthWrapper.appendChild(widthLabel);
  
    let roomHeight = document.createElement('input');
    roomHeight.type = 'text';
    roomHeight.classList.add('height-input');
    let heightLabel = document.createElement('span');
    heightLabel.classList.add('input-label');
    heightLabel.innerHTML = 'Высота';
    let heightWrapper = document.createElement('div');
    heightWrapper.classList.add('height-measurement');
    heightWrapper.appendChild(roomHeight);
    heightWrapper.appendChild(heightLabel);
  
    newRoom.appendChild(delButton);
    newRoom.appendChild(lengthWrapper);
    newRoom.appendChild(widthWrapper);
    newRoom.appendChild(heightWrapper);
    roomsWrapper.appendChild(newRoom);
  
    delButton.addEventListener('click', () => {
      delButton.parentElement.remove();
    });
  };
  const resetButton = document.querySelector('.reset-button');// Сброс всех введенных данных и очистка интерфейса
  resetButton.onclick = () => {
    roomsWrapper.innerHTML = '';
    areaDisplay.innerHTML = '';
    materialAmountDisplay.innerHTML = '';
    materialTypeDisplay.innerHTML = '';
  };


// РАСЧЕТЫ.

// Определение размеров доступных материалов и их веса
const sizes = { // Размеры материаолов в виде - Длина x Ширина x Высота.
    "1": [
      [600, 200, 200],
      [600, 300, 200],
      [600, 400, 200]
    ],
    "2": [
      [600, 200, 200],
      [600, 250, 200],
      [600, 200, 100]
    ],
    "3": [
      [500, 300, 200],
      [500, 250, 200],
      [500, 300, 150]
    ],
    "4": [
      [250, 120, 65],
      [250, 120, 88],
      [250, 120, 138]
    ],
    "5": [
      [600, 300, 250],
      [600, 375, 250],
      [600, 400, 250]
    ]
};
  
const material_mapping = {
    "1": "Газоблок",
    "2": "Пеноблок",
    "3": "Полистиролбетон",
    "4": "Кирпич Одинарный",
    "5": "Газосиликатные блоки"
};
  
const weight = { 
    "1": [ // Плотность и вес за штуку.
      { label: "D400", weightPerItem: 2.4 }, 
      { label: "D600", weightPerItem: 3.6 },
      { label: "D800", weightPerItem: 4.2 }
    ],
    "2": [
      { label: "D600", weightPerItem: 15 },
      { label: "D700", weightPerItem: 23 },
      { label: "D800", weightPerItem: 28 }
    ],
    "3": [
      { label: "D450", weightPerItem: 3.2 },
      { label: "D500", weightPerItem: 3.9 },
      { label: "D600", weightPerItem: 6.1 }
    ],
    "4": [
      { label: "M150", weightPerItem: 3.2 }, 
      { label: "M200", weightPerItem: 3.2 },
      { label: "M300", weightPerItem: 3.2 }
    ],
    "5": [
      { label: "D300", weightPerItem: 1.6 },
      { label: "D400", weightPerItem: 2.6 },
      { label: "D500", weightPerItem: 3.6 }
    ]
};

const materialSizes = {
  "Газоблок": {
    sizes: [
      [0.6, 0.2, 0.2],
      [0.6, 0.3, 0.2],
      [0.6, 0.4, 0.2]
    ],
    prices: [520, 780, 1040] // Цена за штуку 21780 тенге за куб м
  },
  "Пеноблок": {
    sizes: [
      [0.6, 0.2, 0.2],
      [0.6, 0.25, 0.25],
      [0.6, 0.2, 0.1]
    ],
    prices: [1140, 1800, 2280] // Цена за штуку 47500 тенге за куб м
  },
  "Полистиролбетон": {
    sizes: [
      [0.5, 0.3, 0.2],
      [0.5, 0.25, 0.2],
      [0.5, 0.3, 0.15]
    ],
    prices: [870, 720, 650] // Цена за штуку 29000 тенге за куб м
  },
  "Кирпич": {
    sizes: [
      [0.25, 0.12, 0.065],
      [0.5, 0.25, 0.088],
      [0.5, 0.3, 0.138]
    ],
    prices: [50, 80, 130] // Цена за штуку 
  },
  "Газосиликатные блоки": {
    sizes: [
      [0.6, 0.3, 0.25],
      [0.6, 0.375, 0.25],
      [0.6, 0.4, 0.25]
    ],
    prices: [760, 950, 1010] // Цена за штуку 17000 тенге за куб м
  },
};

// Обновление интерфейса в зависимости от выбранного материала
let material_dropdown = document.getElementsByClassName("material-dropdown")[0]
material_dropdown.addEventListener("change", ()=>{
  let material_value = material_dropdown.value
  let labels = document.getElementsByClassName("size-label")
  let radios = document.getElementsByClassName("weight-label")
  // Подстраивает размеры для материалов.
  for(let i=0; i<labels.length; i++){
    labels[i].innerHTML = sizes[material_value][i].join("x")
    
  }
  // Подстраивает вес для материалов.
  for(let i=0; i<radios.length; i++){
    radios[i].innerHTML = weight[material_value][i]["label"]
  }
})

// Расчет общего объема всех комнат
function get_total_volume() {
  let lengths = document.getElementsByClassName("length-input");
  let widths = document.getElementsByClassName("width-input");
  let heights = document.getElementsByClassName("height-input");

  let totalVolume = 0;

  for (let i = 0; i < lengths.length; i++) {
    let length = parseInt(lengths[i].value);
    let width = parseInt(widths[i].value);
    let height = parseInt(heights[i].value);

    totalVolume += length * width * height;
  }

  return totalVolume / 1000000; 
}

// Расчет общей площади стен всех комнат
function get_wall_area() {
  let lengths = document.getElementsByClassName("length-input");
  let widths = document.getElementsByClassName("width-input");
  let heights = document.getElementsByClassName("height-input");

  let totalWallArea = 0;

  for (let i = 0; i < lengths.length; i++) {
    let length = parseInt(lengths[i].value) / 100; // Преобразование в метры
    let width = parseInt(widths[i].value) / 100; 
    let height = parseInt(heights[i].value) / 100; 

    let perimeter = 2 * (length + width);
    totalWallArea += perimeter * height; // Расчет площади стен в м квадрат
  }
  return totalWallArea;
}

// Проверка выбранного размера материала
function checked_radio(){
  // Проверка, какой radio button выбран.
  let r = document.getElementsByName("size")
  for(var i = 0; i < r.length; i++) {
    if(r[i].checked) {
      return r[i].value
    }
  }
}

// Расчет необходимого количества материалов для покрытия стен
function get_quantity_materials() {
  let wallArea = get_wall_area(); // Получаем площадь стен в м²
  let materialValue = material_dropdown.value;
  let radioValue = checked_radio();
  let size = sizes[materialValue][radioValue];
  let blockArea = (size[0]/1000) * (size[1]/1000); // Площадь одного блока в м²

  let quantity = Math.ceil(wallArea / blockArea); // Необходимое количество блоков
  return quantity;
}

// Расчет общего веса всех необходимых материалов
function calculate_material_weight(quantity) {
  let material_value = material_dropdown.value;
  let radio_value = checked_radio();
  let weightPerItem = weight[material_value][radio_value].weightPerItem;

  return quantity + weightPerItem; // Вес в килограммах
}

// Расчет стоимости всех необходимых материалов
function calculate_material_cost(quantity) {
  let material_type = material_mapping[material_dropdown.value];
  let radio_value = checked_radio();
  let pricePerItem = materialSizes[material_type].prices[radio_value];

  return quantity * pricePerItem; // Стоимость в выбранной валюте
}

// Обработка клика по кнопке "Расчитать" и вывод результатов расчета
document.getElementsByClassName("calc-btn")[0].addEventListener("click", () => {
  let quantityMaterials = get_quantity_materials();
  let totalVolume = get_total_volume();
  let totalWeight = calculate_material_weight(quantityMaterials);
  let totalCost = calculate_material_cost(quantityMaterials);

  document.getElementsByClassName("material-type-label")[0].innerHTML = `Материал: ${material_mapping[material_dropdown.value]}`;
  document.getElementsByClassName("material-amount-label")[0].innerHTML = `Количество: ${quantityMaterials} штук`;
  document.getElementsByClassName("material-weight-label")[0].innerHTML = `Общий вес: ${totalWeight} кг`;
  document.getElementsByClassName("bid-price-label")[0].innerHTML = `Общая стоимость: ${totalCost} тенге`;
  document.getElementsByClassName("display-area")[0].innerHTML = `Площадь стен: ${get_wall_area().toFixed(2)} м²`;
});