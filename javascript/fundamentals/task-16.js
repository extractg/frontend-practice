const employees = [
    { id: 1, name: "Anna", salary: 1200, active: true },
    { id: 2, name: "John", salary: 1800, active: true },
    { id: 3, name: "Mike", salary: 2200, active: false },
    { id: 4, name: "Kate", salary: 2500, active: true },
    { id: 5, name: "David", salary: 900, active: true },
    { id: 6, name: "Sarah", salary: 3000, active: false },
];

// Оставить только активных сотрудников, зарплата которых составляет 1500 или больше.

// Увеличить зарплату этих сотрудников на 10%.

// В результате оставить только свойства name и salary, исключив остальные.

// Не изменять оригинальный массив.

// Сохранить результат в переменную result.

const result = employees
.filter((employee) => employee.active && employee.salary >= 1500  )
.map((employee) => ({
        name: employee.name,
        salary: employee.salary * 1.10
    }));
console.log(result)