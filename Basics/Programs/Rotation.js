let isRotation = (str1,str2) => {
    return str1.concat(str1).includes(str2);
}
console.log(isRotation("abcd","cdab"));