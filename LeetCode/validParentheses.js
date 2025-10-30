/**
 * @param {string} s
 * @return {boolean}
 */
/*const isValid = (s) => {
    // each possible pair of parentheses
    const pairs = {
        ')' : '(',
        ']' : '[',
        '}' : '{'
    }
    //each opener in a set to be able to hus .has() function
    const openers = new Set(['(', '[', '{']);

    //empty stack to store and remove characters
    const stack = [];

    //for loop of the characters in the string
/!*    for(const ch of s) {
        //if the opener has the particular character - then push to stack
        if(openers.has(ch)) stack.push(ch);
        //else it must be a closing bracket
        else {
            const expect = pairs[ch];
            // If it's not a valid closing bracket or it doesn't match the top of the stack, invalid
                //return false
            if(!expect || stack.pop() !== expect) return false;
        }
    }*!/

    //for loop of the characters in the string
    for(let i = 0; i < s.length; i++){
        //actual character
        let ch = s[i];

        //if character in openers - push to stack
        if(openers.has(ch)) stack.push(ch);
        //if closing character - and not matches the exp
        else {
            // If it's not a valid closing bracket or it doesn't match the top of the stack, invalid
            const expect = pairs[ch];
            if(!expect || stack.pop() !== expect) return false;
        }
    }

    // If the stack is empty, all brackets were properly matched
    return stack.length === 0;
};*/


const isValid = (s) => {
    const pairs = {
        ')' : '(',
        ']' : '[',
        '}' : '{'
    }

    const openers = new Set(['(', '[', '{'])

    const stack = [];

    for(let i = 0; i < s.length; i++){
        let ch = s[i];

        if(openers.has(ch)) {
            stack.push(ch);
        }
        else {
            const expect = pairs[ch];

            if(!expect || stack.pop() !== expect) return false;
        }
    }

    return stack.length === 0;
}

console.log(isValid('()'), true)
console.log(isValid("()[]{}"), true)
console.log(isValid("(]"), false)
console.log(isValid("([])"), true)
console.log(isValid("([)]"), false)



