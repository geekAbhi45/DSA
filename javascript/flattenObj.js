function flattenObject(obj, prefix = "", result = {}) {
    for (let key in obj) {
        let newKey = prefix ? prefix + "." + key : key;

        if (typeof obj[key] === "object" && obj[key] !== null && !Array.isArray(obj[key])) {
            flattenObject(obj[key], newKey, result);
        } else {
            result[newKey] = obj[key];
        }
    }

    return result;
}

const obj = {
    name: "John",
    address: {
        city: "Bangalore",
        pin: {
            code: 560001
        }
    }
};

console.log(flattenObject(obj));