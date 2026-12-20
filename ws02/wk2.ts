interface IMessageSender {
    send(to: string, text: string): void;
}

class EmailSender implements IMessageSender {
    public send(to: string, text: string): void {
        this.connectSmtpServer();
        console.log(`ส่ง Email ถึง ${to} : "${text}" สำเร็จ`);
    }

    private connectSmtpServer(): void {
        console.log("...กำลังเชื่อมต่อ SMTP Server");
    }
}

class SmsSender implements IMessageSender {
    public send(to: string, text: string): void {
        if (!this.checkPhoneFormat(to)) {
            console.log(`ส่ง SMS ไม่สำเร็จ: เบอร์ ${to} ไม่ถูกต้อง`);
            return;
        }
        console.log(`ส่ง SMS ถึง ${to} : "${text}" สำเร็จ`);
    }

    private checkPhoneFormat(phone: string): boolean {
        console.log(`...กำลังตรวจสอบรูปแบบเบอร์โทร ${phone}`);
        return /^0\d{9}$/.test(phone);
    }
}

const sender1: IMessageSender = new EmailSender();
sender1.send("somchai@mail.com", "ยืนยันการสั่งซื้อเรียบร้อย");

const sender2: IMessageSender = new SmsSender();
sender2.send("0631540787", "รหัส OTP ของคุณคือ 111111");
sender2.send("12345", "ข้อความทดสอบ");
