const output = document.getElementById('output');
const buttons = document.querySelectorAll('.btn');
const clear = document.getElementById('btn-clear'); 
const equal = document.getElementById('btn-equal');

// Handle button clicks
buttons.forEach(button => {
    button.addEventListener('click', () => {
        let value = button.innerText;
        output.value += value;
    });
});

// Handle equal (=) button
equal.addEventListener('click', () => {
    if (output.value !== '') {
        try {
            let answer = eval(output.value); // evaluates the string expression
            output.value = answer;
        } catch (error) {
            output.value = 'Error'; // show error if expression is invalid
        }
    }
});

// Handle clear (C) button
clear.addEventListener('click', () => {
    output.value = '';
});
