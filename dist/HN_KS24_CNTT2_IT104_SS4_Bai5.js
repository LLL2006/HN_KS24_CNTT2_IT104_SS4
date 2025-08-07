"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function printfStaffInfo(staff) {
    console.log(`Nhân viên: ${staff.name} (${staff.age} tuổi), Mã nhân viên: ${staff.employeeId} - Phòng: ${staff.department}`);
}
const staff = {
    name: "A",
    age: 26,
    employeeId: "EMP01",
    department: "Kế toán",
};
printfStaffInfo(staff);
//# sourceMappingURL=HN_KS24_CNTT2_IT104_SS4_Bai5.js.map