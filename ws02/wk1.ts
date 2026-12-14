class AirConditioner {
    private _temperature: number = 25
    private _isOn: boolean = false

    public turnOn(): void {
        this._isOn = true;
        console.log("เปิดแอร์แล้ว อุณหภูมิ", this._temperature);
    }
    public turnOff(): void {
        this._isOn = false;
        console.log("ปิดแอร์แล้ว");
    }
    public setTemperature(temp:number) {
        if (!this._isOn) {
            console.log("ไม่สามารถปรับอุณหภูมิได้ กรุณาเปิดแอร์ก่อน");
            return;
        }
        if (temp < 16 || temp > 30) {
            console.log("อุณหภูมิต้องอยู่ระหว่าง 16 - 30 องศาเซลเซียส");
            return;
        }
        this._temperature = temp;
        console.log(`ปรับอุณหภูมิเป็น ${this._temperature}°C`);
    }
    get status(): string {
        if (this._isOn) {
            return `เปิดอยู่ (${this._temperature}°C)`;
        }
        return "ปิดอยู่";
    }
}
const air1 = new AirConditioner();
air1.turnOn();
console.log(air1.status);
air1.setTemperature(1000000000);
console.log(air1.status);







//air1.setTemperature(16);
//console.log(air1.status);