function containsKeyword(productName, keyword){
    return productName.toLowerCase().includes(keyword.toLowerCase());
}
const result=containsKeyword("Wireless Mouse","mouse");
console.log(result);