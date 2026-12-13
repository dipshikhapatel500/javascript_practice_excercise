function getProductPrefix(code){
    return code.slice(0,3);
}
const product_code='MOB-2048';
const result =getProductPrefix(product_code);
console.log(result);