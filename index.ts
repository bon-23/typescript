class User {
    // Атрибут класса для подсчета количества экземпляров User
    static count: number = 0;

    // Приватные поля для хранения данных
    private _name: string;
    private _login: string;
    private _password: string;
    private _grade: number;

    // Конструктор
    constructor(name: string, login: string, password: string, grade: number) {
        this._name = name;
        this._login = login;
        this._password = password;
        this._grade = grade;
        // Увеличиваем счетчик при создании нового экземпляра
        User.count++;
    }

    // Свойство для name (доступно и для чтения, и для изменения)
    get name(): string {
        return this._name;
    }

    set name(value: string) {
        this._name = value;
    }

    // Свойство для login (только для чтения)
    get login(): string {
        return this._login;
    }

    set login(value: string) {
        console.log("Невозможно изменить логин!");
    }

    // Свойство для password (только для изменения)
    get password(): string {
        return "********";
    }

    set password(value: string) {
        this._password = value;
    }

    // Свойство для grade (не доступно ни для чтения, ни для изменения)
    get grade(): any {
        return "Неизвестное свойство grade";
    }

    set grade(value: any) {
        console.log("Неизвестное свойство grade");
    }

    // Метод showInfo
    showInfo(): void {
        console.log(`Name: ${this._name}, Login: ${this._login}`);
    }

    // Метод lt (less than)
    lt(other: User): boolean {
        return this._grade < other._grade;
    }

    // Метод gt (greater than)
    gt(other: User): boolean {
        return this._grade > other._grade;
    }

    // Метод eq (equal)
    eq(other: User): boolean {
        return this._grade === other._grade;
    }
}

class SuperUser extends User {
    // Атрибут класса для подсчета количества экземпляров SuperUser
    static count: number = 0;

    private _role: string;

    constructor(name: string, login: string, password: string, role: string, grade: number) {
        super(name, login, password, grade);
        this._role = role;
        SuperUser.count++;
    }

    // Свойство для role
    get role(): string {
        return this._role;
    }

    set role(value: string) {
        this._role = value;
    }

    // Переопределенный метод showInfo
    showInfo(): void {
        console.log(`Name: ${this.name}, Login: ${this.login}, Role: ${this._role}`);
    }
}

// ------------------ Проверка работы ------------------
const user1 = new User('Paul McCartney', 'paul', '1234', 3);
const user2 = new User('George Harrison', 'george', '5678', 2);
const user3 = new User('Richard Starkey', 'ringo', '8523', 3);
const admin = new SuperUser('John Lennon', 'john', '0000', 'admin', 5);

user1.showInfo();
admin.showInfo();

const users = User.count;
const admins = SuperUser.count;
console.log(`Всего обычных пользователей: ${users}`);
console.log(`Всего супер-пользователей: ${admins}`);

console.log(user1.lt(user2));
console.log(admin.gt(user3));
console.log(user1.eq(user3));

user3.name = 'Ringo Star';
user1.password = 'Pa$$w0rd';
console.log(user3.name);
console.log(user1.password);
console.log(user3.login);
user2.login = 'geo';
console.log(user2.password);
console.log(user2.login);
console.log(admin.grade);
admin.grade = 10;