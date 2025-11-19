const rows = (num) => {
    let triangle = [];

    if(num === 0) return triangle;

    triangle.push([1]);

    for(let i = 1; i < num; i++){
        const prev = triangle[i - 1];
        const row = [];

        row.push(1);

        for(let j = 0; j < prev.length - 1; j++){
            row.push(prev[j] + prev[j + 1]);
        }

        row.push(1);
        triangle.push(row);
    }

    return triangle;
};


console.log(rows(0), []);
console.log(rows(1), [[1]]);
console.log(rows(2), [[1], [1, 1]]);
console.log(rows(3), [[1], [1, 1], [1, 2, 1]]);
console.log(rows(4), [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1]]);
console.log(rows(5), [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1], [1, 4, 6, 4, 1]]);
console.log(rows(6), [
        [1],
        [1, 1],
        [1, 2, 1],
        [1, 3, 3, 1],
        [1, 4, 6, 4, 1],
        [1, 5, 10, 10, 5, 1],
    ]);



