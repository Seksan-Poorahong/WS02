class Vehicle {
    protected brand: string;
    protected speed: number = 0;

    constructor(brand: string) {
        this.brand = brand;
    }

    public accelerate(amount: number): void {
        this.speed += amount;
        console.log(`${this.brand} เร่งความเร็ว +${amount} | ความเร็วปัจจุบัน ${this.speed} km/h`);
    }

    public getSpeed(): number {
        return this.speed;
    }
}

class ElectricCar extends Vehicle {
    private battery: number = 100;

    constructor(brand: string) {
        super(brand);
    }

    public override accelerate(amount: number): void {
        if (this.battery <= 0) {
            console.log(`${this.brand} แบตเตอรี่หมด ไม่สามารถเร่งความเร็วได้ กรุณาชาร์จ`);
            return;
        }
        super.accelerate(amount);
        this.battery -= 10;
        console.log(`แบตเตอรี่คงเหลือ ${this.battery}%`);
    }

    public charge(): void {
        this.battery = 100;
        console.log(`${this.brand} ชาร์จแบตเตอรี่เต็ม 100% แล้ว`);
    }
}


const car = new Vehicle("Toyota");
car.accelerate(50);
console.log(`ความเร็ว Toyota: ${car.getSpeed()} km/h`);

const ev = new ElectricCar("Tesla");
for (let i = 0; i < 11; i++) {
    ev.accelerate(10);
}
console.log(`ความเร็ว Tesla: ${ev.getSpeed()} km/h`);
ev.charge();
ev.accelerate(20);