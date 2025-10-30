function twoSum (nums, target) {
    let storage = new Map();

    for(const [index, num] of nums.entries()) {
        if(storage[num] !== undefined) return [storage[num], index];
        storage[target - num] = index;
    }

}

console.log(twoSum([2,7,11,15], 9), [0, 1] )