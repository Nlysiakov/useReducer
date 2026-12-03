# useReducer

Приложение в репозитории работает некорректно. Используя хук useReducer, исправь код так, чтобы приложение реализовывало следующую логику:
- при вводе в input для поиска юзера отправляется запрос на поиск по полю username; используй API https://jsonplaceholder.typicode.com/users?username=
- если user найден, то выводятся значения полей name, username и email:
- <img width="562" height="580" alt="image" src="https://github.com/user-attachments/assets/41144219-e5f6-4a38-9e1a-3941a3d6b708" />
- если user не найден, то выводится следующее сообщение:
- <img width="450" height="378" alt="image" src="https://github.com/user-attachments/assets/b7e79b99-109c-46b2-b470-92b210f132ac" />

## Примечания:
- поиск происходит по полному совпадению
- тут можно посмотреть существующих пользователей: https://jsonplaceholder.typicode.com/users
