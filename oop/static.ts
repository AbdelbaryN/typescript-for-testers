class TestData{
    static readonly DEFAULT_PASSWORD = 'TEST@1234';
    private static counter = 0;

    static uniqueEmail(prefix: string = 'user'): string{
        TestData.counter++;
        return `${prefix}_${Date.now()}_${TestData.counter}@test.com`;
    }

    static randomNumber(min: number, max: number): number{
        return Math.floor(Math.random()* (max-min+1))+ min;
    }

}

console.log(TestData.uniqueEmail());
console.log(TestData.uniqueEmail('admin'));
console.log(TestData.randomNumber(1, 10));
console.log(TestData.DEFAULT_PASSWORD);



class Student {
    name: string;
    myCount: number = 0;
    static totalStudents: number = 0;
    static readonly schoolname: string = 'Test';

    constructor(name: string){
        this.name = name;
        this.myCount++;
        Student.totalStudents++;
    }
}

const ahmed = new Student('Ahmed');
const mona = new Student('Mona');
const sara = new Student('Sara');

console.log(ahmed.myCount, mona.myCount, sara.myCount);
console.log(Student.totalStudents);
console.log(Student.schoolname);