let compliments = [
    "Ты самая добрая!",
    "Ты невероятная!",
    "Ты вдохновляешь!",
    "Ты делаешь каждый день лучше",
    "Ты прекрасна!",
    "Ты словно весенний цветок!",
    "Ты наполняешь мир теплом!",
    "Ты чудо!"
];

function generate() {
    let name = document.getElementById("name").value;
    let role = document.getElementById("role").value;
    let outputDiv = document.getElementById("output");
    
    // Получаем случайный комплимент
    let randomIndex = Math.floor(Math.random() * compliments.length);
    let randomCompliment = compliments[randomIndex];
    
    // Проверяем, введено ли имя
    if (name.trim() === "") {
        name = "дорогая";
    }
    
    // Формируем сообщение (исправлены кавычки на обратные)
    let message = `С 8 Марта, ${role} ${name}! ${randomCompliment} 💐`;
    
    // Добавляем эмодзи в зависимости от роли
    if (role === "мама") {
        message += " 🌷";
    } else if (role === "сестра") {
        message += " 🌸";
    } else if (role === "бабушка") {
        message += " 🌹";
    } else if (role === "подруга") {
        message += " 🌺";
    }
    
    // Выводим сообщение с анимацией
    outputDiv.textContent = message;
    outputDiv.classList.add('show');
    
    // Убираем класс анимации после её завершения, чтобы можно было снова применить
    setTimeout(() => {
        outputDiv.classList.remove('show');
    }, 500);
}