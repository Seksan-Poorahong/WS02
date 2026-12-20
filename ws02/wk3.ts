interface ITaxable {
    getStaffInfo(): string;      
    calculateAnnualTax(): number; 
}

class Staff implements ITaxable {
    public readonly id: string;
    protected name: string;
    protected position: string;
    private _monthlySalary: number;

    constructor(id: string, name: string, monthlySalary: number, position: string = "พนักงานทั่วไป") {
        this.id = id;
        this.name = name;
        this._monthlySalary = monthlySalary;
        this.position = position;
    }

    get monthlySalary(): number {
        return this._monthlySalary;
    }

    public promoteSalary(increaseAmount: number): void {
        if (increaseAmount <= 0) {
            console.log(`ปรับเงินเดือน ${this.name} ไม่สำเร็จ: จำนวนต้องมากกว่า 0`);
            return;
        }
        this._monthlySalary += increaseAmount;
        console.log(`ปรับเงินเดือน ${this.name} +${increaseAmount} | เงินเดือนใหม่ ${this._monthlySalary} บาท`);
    }


    public getAnnualIncome(): number {
        return this._monthlySalary * 12;
    }

    public getStaffInfo(): string {
        return `[${this.id}] ${this.name} (${this.position})`;
    }


    public calculateAnnualTax(): number {
        return this.getAnnualIncome() * 0.05;
    }
}

class Developer extends Staff {
    private techAllowance: number; 

    constructor(id: string, name: string, monthlySalary: number, techAllowance: number) {
        super(id, name, monthlySalary, "Developer");
        this.techAllowance = techAllowance;
    }


    public override getAnnualIncome(): number {
        return super.getAnnualIncome() + this.techAllowance * 12;
    }
}

class Manager extends Staff {
    private annualBonus: number;

    constructor(id: string, name: string, monthlySalary: number, annualBonus: number) {
        super(id, name, monthlySalary, "Manager");
        this.annualBonus = annualBonus;
    }

    public override getAnnualIncome(): number {
        return super.getAnnualIncome() + this.annualBonus;
    }


    public override calculateAnnualTax(): number {
        return this.getAnnualIncome() * 0.10;
    }
}

class TaxDepartment {
    private taxpayers: ITaxable[] = [];

    public registerStaff(person: ITaxable): void {
        this.taxpayers.push(person);
    }

    public processAllTaxes(): void {
        console.log("===== รายงานภาษีประจำปี =====");
        let totalTax = 0;
        for (const person of this.taxpayers) {
            const tax = person.calculateAnnualTax();
            totalTax += tax;
            console.log(`${person.getStaffInfo()} : ภาษี ${tax.toLocaleString()} บาท`);
        }
        console.log("-----------------------------");
        console.log(`ยอดภาษีรวมทั้งบริษัท : ${totalTax.toLocaleString()} บาท`);
    }
}

// ทดลองรัน
const s1 = new Staff("S001", "สมชาย", 20000);
const d1 = new Developer("D001", "สมหญิง", 40000, 5000);
const m1 = new Manager("M001", "สมศักดิ์", 60000, 100000);

s1.promoteSalary(-500);
s1.promoteSalary(5000); 
console.log(`เงินเดือน ${s1.id}: ${s1.monthlySalary} บาท`);

const taxDept = new TaxDepartment();
taxDept.registerStaff(s1);
taxDept.registerStaff(d1);
taxDept.registerStaff(m1);
taxDept.processAllTaxes();
