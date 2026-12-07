
let form = document.getElementById("reg_form");
let result = document.getElementById("result");

// Удаление старых сообщений об ошибках

function clearErrors() {
    let errors = document.querySelectorAll(".error");

    for (let i = 0; i < errors.length; i++) {
        errors[i].remove();
    }

    let inputs = document.querySelectorAll(".wrong");

    for (let i = 0; i < inputs.length; i++) {
        inputs[i].classList.remove("wrong");
    }
}


// Вывод ошибки около поля

function showError(id, message) {
    let field = document.getElementById(id);
    field.classList.add("wrong");

    let error = document.createElement("span");
    error.className = "error";
    error.textContent = message;

    field.parentElement.appendChild(error);
}


// Обработка отправки формы

form.addEventListener("submit", function(event) {
    event.preventDefault();

    clearErrors();
    result.textContent = "";

    let correct = true;

    let name = document.getElementById("name").value.trim();
    let surname = document.getElementById("surname").value.trim();
    let birthday = document.getElementById("birthday").value;
    let city = document.getElementById("city").value;
    let login = document.getElementById("login").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let password = document.getElementById("password").value;
    let repeat = document.getElementById("repeat").value;
    let about = document.getElementById("about").value;
    let avatar = document.getElementById("avatar").files[0];
    let agreement = document.getElementById("agreement").checked;
    let notifications = document.getElementById("notifications").checked;
    let gender = document.querySelector('input[name="gender"]:checked');


    // Проверка имени

    if (name == "") {
        showError("name", "Введите имя");
        correct = false;
    } else if (!/^[а-яёa-z]+([ -][а-яёa-z]+)*$/i.test(name)) {
        showError("name", "Имя должно содержать буквы");
        correct = false;
    }


    // Проверка фамилии

    if (surname == "") {
        showError("surname", "Введите фамилию");
        correct = false;
    } else if (!/^[а-яёa-z]+([ -][а-яёa-z]+)*$/i.test(surname)) {
        showError("surname", "Фамилия должна содержать буквы");
        correct = false;
    }


    // Проверка даты рождения

    if (birthday == "") {
        showError("birthday", "Укажите дату рождения");
        correct = false;
    } else if (new Date(birthday + "T00:00:00") > new Date()) {
        showError("birthday", "Дата рождения не может быть в будущем");
        correct = false;
    }


    // Проверка логина

    if (login == "") {
        showError("login", "Введите логин");
        correct = false;
    } else if (!/^[a-zа-яё0-9_]+$/i.test(login)) {
        showError("login", "Используйте буквы, цифры и знак _");
        correct = false;
    }


    // Проверка электронной почты

    if (email == "") {
        showError("email", "Введите электронную почту");
        correct = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
               document.getElementById("email").validity.typeMismatch) {
        showError("email", "Некорректный адрес почты");
        correct = false;
    }


    // Проверка номера телефона

    if (phone != "") {
        let digits = phone.replace(/[^0-9]/g, "");

        if (!/^\+?[0-9 ()-]+$/.test(phone) ||
            digits.length < 10 || digits.length > 15) {

            showError("phone", "Введите корректный номер телефона (10–15 цифр)");
            correct = false;
        }
    }


    // Проверка пароля

    if (password.trim() == "") {
        showError("password", "Введите пароль");
        correct = false;
    } else if (password.length < 8) {
        showError("password", "Пароль должен содержать минимум 8 символов");
        correct = false;
    }


    // Проверка повторного пароля

    if (repeat == "") {
        showError("repeat", "Повторите пароль");
        correct = false;
    } else if (password != repeat) {
        showError("repeat", "Пароли не совпадают");
        correct = false;
    }


    // Проверка фотографии

    if (avatar && avatar.type.indexOf("image/") != 0) {
        showError("avatar", "Выберите изображение");
        correct = false;
    }


    // Проверка согласия с условиями

    if (agreement == false) {
        showError("agreement", "Необходимо принять пользовательское соглашение");
        correct = false;
    }


    // Если есть ошибки, не отправляем форму

    if (correct == false) {
        let first = document.querySelector(".wrong");

        if (first) {
            first.focus();
        }

        return;
    }


    // Получаем значение пола

    let genderText = "Не указан";

    if (gender != null) {
        if (gender.value == "male") {
            genderText = "Мужской";
        } else {
            genderText = "Женский";
        }
    }


    // Сохраняем введённые данные

    let text = "Форма успешно заполнена!\n\n";

    text += "Имя: " + name + "\n";
    text += "Фамилия: " + surname + "\n";
    text += "Дата рождения: " + birthday + "\n";
    text += "Пол: " + genderText + "\n";
    text += "Город: " + (city || "Не указан") + "\n";
    text += "Логин: " + login + "\n";
    text += "Электронная почта: " + email + "\n";
    text += "Телефон: " + (phone || "Не указан") + "\n";
    text += "Пароль: скрыт\n";
    text += "Фотография: " + (avatar ? avatar.name : "Не выбрана") + "\n";
    text += "О себе: " + (about || "Не указано") + "\n";
    text += "Соглашение: принято\n";
    text += "Уведомления: " + (notifications ? "Да" : "Нет");


    // Очистка формы и вывод результата

    form.reset();
    result.textContent = text;

    result.scrollIntoView({block: "nearest"});
});


// Обработка кнопки очистки формы

form.addEventListener("reset", function() {
    clearErrors();
    result.textContent = "";
});
