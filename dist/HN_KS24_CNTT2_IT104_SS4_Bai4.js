"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const processInput = (input) => {
    if (typeof input === "string") {
        const length = input.length;
        console.log(`${length} ký tự`);
    }
    else if (typeof input === "number") {
        if (input % 2 == 0) {
            console.log("Đây là số chẵn");
        }
        else {
            console.log("Đây là số lẻ");
        }
    }
};
processInput("LuciusLLL");
processInput(1);
processInput(12);
//# sourceMappingURL=HN_KS24_CNTT2_IT104_SS4_Bai4.js.map