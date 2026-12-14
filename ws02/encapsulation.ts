class BankAccont{
    // property
    public  readonly accountName: string;
    private _balance: number;
    // method
    constructor(a: string,b: number){
        this.accountName = a;
        this._balance = b;
    }

    get balance(){
        return this._balance;
    }

    public showBa1(){
        console.log(`ชื่อบัญชี ${this.accountName} ยอดเงิน ${this.balance}`);
    }

    public deposit(amount: number){
        if(amount <= 0){
            console.log("ไม่สามารถฝากเงินยอดที่น้อยกว่า 0 บาท");
        }
        this._balance += amount;
        console.log(`ฝากเงิน ${amount} บาท`);
        this.showBa1();
    }

    public withdraw(amount: number){
        if(amount <= 0){
            console.log("ไม่สามารถถอนเงินยอดที่น้อยกว่า 0 บาท");
        }
        if(amount <= 0){
            console.log("ยอดเงินในบัญชีไม่เพียงพอ ไม่สามารถทำรายการได้");
        }
        this._balance -= amount;
        console.log(`ถอนเงิน ${amount} บาท`);
        this.showBa1();
    }
}

const acc1 = new BankAccont("Seksan",1000000);
acc1.showBa1();
acc1.deposit(5000);
const acc2 = new BankAccont("Poom",2000000);
acc1.showBa1();
acc1.withdraw(20000);