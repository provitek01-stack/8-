let compliments = [
    "Ты самая красивая!",
    "Ты самая добрая!",
    "Ты самая креативная!",
    "Ты самая любимая!",
    "Ты самая нежная!",
    "Ты самая заботливая!",
    "Ты самая удивительная!",
    "Ты самая талантливая!",
    "Ты самая прекрасная!",
    "Ты самая восхитительная!",
    "Ты самая очаровательная!",
    "Ты самая чудесная!",
    "Ты самая неповторимая!",
    "Ты самая солнечная!",
    "Ты самая цветущая!"
];

let additionalWishes = [
    "Желаю счастья и любви!",
    "Пусть сбываются мечты!",
    "Будь всегда такой же прекрасной!",
    "Море улыбок и цветов!",
    "Весеннего настроения!",
    "Радости и тепла!",
    "Пусть каждый день будет праздником!",
    "Сияй ярко, как весеннее солнце!",
    "Будь любима и счастлива!",
    "Цвети и вдохновляй!"
];

function generate() {
    let name = document.getElementById("name").value.trim();
    let role = document.getElementById("role").value;

    if (name === "") {
        name = "Дорогая";
    }

    let randomCompliment = compliments[Math.floor(Math.random() * compliments.length)];
    let randomWish = additionalWishes[Math.floor(Math.random() * additionalWishes.length)];
    
    // Иногда добавляем дополнительный сюрприз
    let surprise = "";
    if (Math.random() > 0.7) {
        surprise = " 🌟 Ты лучше всех! 🌟";
    }
    
    let message = `🌷 С 8 марта, ${role} ${name}! 🌷\n${randomCompliment}\n${randomWish}${surprise}`;
    
    document.getElementById("output").innerHTML = message.replace(/\n/g, '<br>');

    // Удаляем старые конфетти
    let oldConfetti = document.querySelectorAll('.confetti');
    oldConfetti.forEach(c => c.remove());

    createConfetti();
    createFlowerPetals(); // Добавляем лепестки цветов
}

function createConfetti() {
    for (let i = 0; i < 60; i++) { // Ещё больше конфетти
        let conf = document.createElement("div");
        conf.className = "confetti";
        
        // Весенние цвета
        let colors = ['#ff99cc', '#ffb6c1', '#ffc0cb', '#ff69b4', '#db7093', '#ff1493', '#ffa500', '#ffd700', '#98fb98', '#87cefa'];
        conf.style.background = colors[Math.floor(Math.random() * colors.length)];
        
        conf.style.left = Math.random() * 100 + "%";
        conf.style.animationDuration = (Math.random() * 4 + 2) + "s";
        conf.style.animationDelay = Math.random() * 2 + "s";
        conf.style.width = (Math.random() * 15 + 8) + "px";
        conf.style.height = (Math.random() * 25 + 15) + "px";
        conf.style.transform = `rotate(${Math.random() * 360}deg)`;
        
        document.body.appendChild(conf);

        setTimeout(() => {
            conf.remove();
        }, 6000);
    }
}

function createFlowerPetals() {
    // Создаём дополнительные лепестки цветов
    for (let i = 0; i < 20; i++) {
        let petal = document.createElement("div");
        petal.className = "confetti";
        petal.style.background = ['#ffb7c5', '#ffaabb', '#ff9eb5', '#ff92a5'][Math.floor(Math.random() * 4)];
        petal.style.width = "20px";
        petal.style.height = "20px";
        petal.style.clipPath = "polygon(50% 0%, 80% 30%, 50% 70%, 20% 30%)";
        petal.style.left = Math.random() * 100 + "%";
        petal.style.animationDuration = (Math.random() * 5 + 3) + "s";
        petal.style.opacity = "0.6";
        document.body.appendChild(petal);
        
        setTimeout(() => {
            petal.remove();
        }, 6000);
    }
}