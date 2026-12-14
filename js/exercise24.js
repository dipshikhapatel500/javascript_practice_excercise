function calculateSubtotal(price,quantity){
    return price*quantity;
}
function calculateDiscount(total){
    if(total>=1000){
        return total*0.10;
    }
    return 0;
}

function calculateBill(price,quantity){
    const subtotal=calculateSubtotal(price,quantity);{
    const discount=calculateDiscount(subtotal);
    const finalAmount=subtotal-discount;

    console.log(`Subtotal = ${subtotal}; Discount = ${discount}; Final amount = ${finalAmount}`);
    return finalAmount;
    }

}