interface IPaymentGatway{
    pay(amount: number): boolean;
}

class PromtPay implements IPaymentGatway{
    pay(amount: number): boolean{
        this.generateQR(amount);
        this.verifywithBank();
        console.log(`ชำระเงินผ่าน PromtPay ยอดเงิน ${amount} บาท`)
        return true;
    }
    private generateQR(amount:number){
        console.log(`สร้าง QR Code เพื่อชำระเงิน ${amount} บาท`)
    }
    private verifywithBank(){
        console.log(`ตรวจสอบการชำระเงินกับทางธนาคารผ่าน PromptPay`);
    }
}

class CreaditCard implements IPaymentGatway{
    constructor(private cardNo: string){};
    public pay(amount: number): boolean {
        this.validateCard();
        console.log(`ชำระเงินผ่านบัตรเครดิต ${this.cardNo} จำนวนเงิน ${amount} บาท`);
        return true;
    }
    private validateCard(){
        console.log(`ตรวจสอบวงเงินบัตรเครดิต ${this.cardNo}`);
    }
}

const pay1 = new PromtPay();
pay1.pay(420);
const pay2 = new CreaditCard("8478517581456344");
pay2.pay(1200);