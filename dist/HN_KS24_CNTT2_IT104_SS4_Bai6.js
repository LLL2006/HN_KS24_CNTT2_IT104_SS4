"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let listProduct = [
    {
        id: "P001",
        name: "Áo thun",
        price: 200000,
        category: { id: "C001", name: "Thời trang" },
        discount: 0.1
    },
    {
        id: "P002",
        name: "Giày thể thao",
        price: 800000,
        category: { id: "C002", name: "Giày dép" }
    },
    {
        id: "P003",
        name: "Balo laptop",
        price: 500000,
        category: { id: "C003", name: "Phụ kiện" },
        discount: 0.05
    }
];
function getFinalPrice(product) {
    if (product.discount) {
        return product.price * (1 - product.discount);
    }
    return product.price;
}
function printfProductInfo(product) {
    const finalPrice = getFinalPrice(product);
    console.log(`Tên: ${product.name} | Danh mục: ${product.category.name} | Giá gốc: ${product.price} | Giá sau giảm: ${finalPrice}`);
}
listProduct.forEach(printfProductInfo);
//# sourceMappingURL=HN_KS24_CNTT2_IT104_SS4_Bai6.js.map