# Personal Portfolio — Карим Мамиев

Отдельный экзаменационный сайт с тёмным оформлением и красным неоновым свечением по мотивам «Человека-бензопилы».

## Запуск

Откройте папку в VS Code. Для загрузки JSON нужен локальный сервер. Выполните в терминале при установленном Node.js

```powershell
node server.cjs
```

Затем откройте http://localhost:8000/ в браузере.

Можно также открыть `index.html` двойным щелчком. После изменения данных JSON или JavaScript обновите локальную сборку командой `node build-offline.cjs`.

## Возможности

- Адаптивная навигация и переключение темы
- Навыки и услуги из JSON
- Каталог из 12 учебных примеров с поиском, фильтрами, сортировкой и избранным
- Окно проекта, слайдер отзывов и FAQ
- Проверка формы, маска телефона и сохранение черновика
- Загрузка JSON через Fetch API и повторная попытка при ошибке

## Технологии

HTML5, CSS3, JavaScript, ES Modules, JSON, Fetch API, LocalStorage, SessionStorage.

## Данные

Проекты, цены и отзывы демонстрационные. Перед сдачей замените их своими работами и реальными сведениями об образовании. Форма имитирует отправку сообщения.

Портреты персонажей в `assets` взяты из MyAnimeList. Персонажи и иллюстрации принадлежат их правообладателям. Тексты отзывов вымышлены для оформления учебного проекта.

- [Дэнджи](https://myanimelist.net/character/170732/Denji)
- [Пауэр](https://myanimelist.net/character/170733/Power)
- [Макима](https://myanimelist.net/character/170734/Makima)
- [Аки Хаякава](https://myanimelist.net/character/170735/Aki_Hayakawa)
- [Химэно](https://myanimelist.net/character/170765/Himeno)
- [Кобэни](https://myanimelist.net/character/174749/Kobeni_Higashiyama)
- [Кисибэ](https://myanimelist.net/character/174748/Kishibe_)
- [Ангел](https://myanimelist.net/character/174744/Angel_Devil)
- [Почита](https://myanimelist.net/character/174750/Pochita)
- [Бим](https://myanimelist.net/character/174745/Beam)

## Публикация

Создайте отдельный репозиторий GitHub. После загрузки файлов выберите Settings → Pages → Deploy from a branch → main → / (root) → Save.
