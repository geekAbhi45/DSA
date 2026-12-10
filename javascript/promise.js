//output calculator


//1
console.log("Start");

Promise.resolve(10)
    .then((value) => {
        console.log(value);
        return value * 2;
    })
    .then((value) => {
        console.log(value);
        return value + 5;
    })
    .then((value) => {
        console.log(value);
    });

console.log("End");


//2 

console.log("Start");

Promise.resolve(10)
    .then((value) => {
        console.log("A", value); // A 10
        return value * 2;
    })
    .then((value) => {
        console.log("B", value);
        throw new Error("Something went wrong"); // B 20
    })
    .then((value) => {
        console.log("C", value);    
        return value + 5;
    })
    .catch((error) => {
        console.log("Error:", error.message); // Error something went wrog
        return 100;
    })
    .then((value) => {
        console.log("D", value);  //100
    });

console.log("End");


//3

console.log("Start");

Promise.resolve(5)
    .then((value) => {
        console.log("A", value);
        return value * 2;
    })
    .then((value) => {
        console.log("B", value);
        return Promise.reject("Failed");
    })
    .catch((error) => {
        console.log("C", error);
        return 50;
    })
    .then((value) => {
        console.log("D", value);
        throw new Error("New Error");
    })
    .catch((error) => {
        console.log("E", error.message);
    });

console.log("End");



//4 
console.log("Start");

Promise.resolve(10)
    .then((value) => {
        console.log("A", value);

        Promise.resolve(20).then((data) => {
            console.log("B", data);
            return 30;
        });
    })
    .then((value) => {
        console.log("C", value);
        return 40;
    })
    .then((value) => {
        console.log("D", value);
    });

console.log("End");


// 5 **
console.log("Start");

Promise.resolve(10)
    .then((value) => {
        console.log("A", value);

        Promise.resolve(20).then((data) => {
            console.log("B", data);
            return 30;
        });
    })
    .then((value) => {
        console.log("C", value);
        return 40;
    })
    .then((value) => {
        console.log("D", value);
    });

console.log("End");


//6*
console.log("Start");

Promise.resolve(1)
    .then((value) => {
        console.log("A", value);

        return Promise.resolve(value + 1);
    })
    .then((value) => {
        console.log("B", value);

        setTimeout(() => {
            console.log("C", value + 1);
        }, 0);

        return value + 2;
    })
    .then((value) => {
        console.log("D", value);
        return Promise.resolve(value + 1);
    })
    .then((value) => {
        console.log("E", value);
    });

console.log("End");



//7 
console.log("Start");

Promise.resolve(10)
    .then((value) => {
        console.log("A", value);
        return value + 5;
    })
    .then((value) => {
        console.log("B", value);
        return Promise.reject("Error 1");
    })
    .then((value) => {
        console.log("C", value);
        return value * 2;
    })
    .catch((error) => {
        console.log("D", error);
        return Promise.resolve(50);
    })
    .then((value) => {
        console.log("E", value);
        return Promise.reject("Error 2");
    })
    .catch((error) => {
        console.log("F", error);
        return 100;
    })
    .then((value) => {
        console.log("G", value);
    });

console.log("End");


// 8 
console.log("Start");

Promise.all([
    Promise.resolve(10),
    Promise.resolve(20),
    Promise.reject("Failed")
])
.then((result) => {
    console.log("A", result);
    return result.length;
})
.catch((error) => {
    console.log("B", error);
    return 100;
})
.then((value) => {
    console.log("C", value);
    return value * 2;
})
.then((value) => {
    console.log("D", value);
});

console.log("End");



console.log("Start");

Promise.all([
    Promise.resolve(10),
    Promise.resolve(20),
    Promise.reject("Failed")
])
.then((result) => {
    console.log("A", result);
    return result.length;
})
.catch((error) => {
    console.log("B", error);
    return 100;
})
.then((value) => {
    console.log("C", value);
    return value * 2;
})
.then((value) => {
    console.log("D", value);
});

console.log("End");

