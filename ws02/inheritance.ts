class Alert{
    protected createdAt : string;
    constructor(protected title:string,protected message:string){
        this.createdAt = new Date().toLocaleTimeString();
    }
    protected getHeader(): string{
        return `[${this.createdAt}] = ${this.title}`;
    }
    public show(){
        console.log(`${this.getHeader()}:${this.title}`)
    }
}

class SuccessAlert extends Alert{
    public override show(){
        console.log(`[Success] -> ${this.getHeader()}: ${this.message}`);
    }
}

class ErrorAlert extends Alert{
    public errorCode: number;
    constructor(title:string,message:string,errorCode: number){
        super(title,message);
        this.errorCode = errorCode;
    }
    public override show(){
        console.log(`[Error ${this.errorCode}] -> ${this.getHeader()}: ${this.message}`)
    }
    
}

const alert1 = new Alert("แจ้งเตือนเปลี่ยน Password","ผู้ใช้กรุณาเปลี่ยนรหัสผ่านทุกเดือน");
alert1.show();

const alert2 = new SuccessAlert("Save Complete","บันทุกข้อมูลในฐานข้อมูลเรียบร้อยแล้ว");
alert2.show();

const alert3 = new ErrorAlert("Server Error","เชื่อมต่อฐานข้อมูลล้มเหลว",501);
alert3.show();