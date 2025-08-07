"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function calculateOrderTotal(order) {
    return order.items.reduce((total, item) => {
        return total + item.product.price * item.quantity;
    }, 0);
}
function printOrder(order) {
    console.log(`Đơn hàng: #${order.orderId}`);
    console.log(`Khách hàng: ${order.customerName}`);
    console.log(`Sản phẩm:`);
    order.items.forEach(item => {
        const name = item.product.name;
        const quantity = item.quantity;
        const totalPrice = item.product.price * quantity;
        console.log(`- ${name} × ${quantity} → ${totalPrice.toLocaleString('vi-VN')} VND`);
    });
    const total = calculateOrderTotal(order);
    console.log(`Tổng cộng: ${total.toLocaleString('vi-VN')} VND`);
    if (order.note) {
        console.log(`Ghi chú: ${order.note}`);
    }
}
const shirt = { id: "P001", name: "Áo sơ mi", price: 250000 };
const pants = { id: "P002", name: "Quần tây", price: 400000 };
const order = {
    orderId: "ORD001",
    customerName: "Nguyễn Văn A",
    items: [
        { product: shirt, quantity: 2 },
        { product: pants, quantity: 1 }
    ],
    note: "Giao sau 18h"
};
printOrder(order);
//# sourceMappingURL=HN_KS24_CNTT2_IT104_SS4_Bai8.js.map