function frequency(arr) {
    let result = {};

    for (let i = 0; i < arr.length; i++) {
        let key = arr[i];

        if (result[key]) {
            result[key]++;
        } else {
            result[key] = 1;
        }
    }

    return result;
}

console.log(frequency([1, 2, 2, 3, 3, 3]));