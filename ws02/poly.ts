interface IShippingProvidor{
    name: string;
    calculateFee(kg:number):number;
}

class ThailandPost implements IShippingProvidor{
    public name: string = "ไปรษณีย์ไทย";
    calculateFee(kg: number): number {
        return 30 + kg * 15;
    }
}

class KerryExpress implements IShippingProvidor{
    public name: string = "KerryExpress";
    calculateFee(kg: number): number {
        return 20 + kg * 12;
    }
}
class Grab implements IShippingProvidor{
    public name: string = "Grab Express";
    calculateFee(kg: number): number {
        return 25 + kg * 20;
    }
}

function showAllShippingFee(kg:number,providors: IShippingProvidor[]){
    console.log(`ค่าขนส่งสำหรับสินค้า ${kg} กิโลกรัม`);
    for(const providor of providors){
        const fee = providor.calculateFee(kg);
        console.log(`- ${providor.name}: ${fee.toFixed(2)} บาท`);
    }
}

const shippingOption: IShippingProvidor[] = [
    new ThailandPost(),
    new KerryExpress(),
    new Grab()
];

showAllShippingFee(4.5, shippingOption);