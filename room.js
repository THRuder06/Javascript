// ДОБАВЛЕНИЕ ДОПОЛНИТЕЛЬНЫХ КОМНАТ.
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
  const resetButton = document.querySelector('.reset-button');
  resetButton.onclick = () => {
    roomsWrapper.innerHTML = '';
    areaDisplay.innerHTML = '';
    materialAmountDisplay.innerHTML = '';
    materialTypeDisplay.innerHTML = '';
  };


// РАСЧЕТЫ.

//Константы.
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


function get_wall_area(){
  // Получение площади стен.
  let lengths = document.getElementsByClassName("length-input")
  let widths = document.getElementsByClassName("width-input")
  let heights = document.getElementsByClassName("height-input")

  let area_wall = 0

  for(let i=0; lengths.length>i; i++){
    let length = parseInt(lengths[i].value)
    let width = parseInt(widths[i].value)
    let height = parseInt(heights[i].value)
    
    area_wall += 2 * (length + width) * height
  }
  return area_wall
}

function checked_radio(){
  // Проверка, какой radio button выбран.
  let r = document.getElementsByName("size")
  for(var i = 0; i < r.length; i++) {
    if(r[i].checked) {
      return r[i].value
    }
  }
}

function get_quantity_materials(){
  // Получение общего количества материала.
  let area_wall = get_wall_area()
  let material_value = material_dropdown.value
  let radio_value = checked_radio()
  let block_volume = sizes[material_value][radio_value].reduce((acc, rec) => acc * rec) / 1000000 // Перевод в кубические метры.

  let quantity = Math.ceil(area_wall / block_volume)
  return quantity
}

document.getElementsByClassName("calc-btn")[0].addEventListener("click", ()=>{
  let quantity_materials = get_quantity_materials()
  document.getElementsByClassName("material-type-label")[0].innerHTML = `Материал: ${material_mapping[material_dropdown.value]}`
  document.getElementsByClassName("material-amount-label")[0].innerHTML = `Количество: ${quantity_materials} штук`
  
})