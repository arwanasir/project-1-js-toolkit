// this function normalizes whitespace

const normalizer = document.querySelector(".normalizer");
const norm_string = document.getElementById("norm_string");
const output = document.getElementById('output');
const error = document.getElementById("error");
const submit = document.querySelector(".normalize")

function normalizeWhitespace(){
    const userString = norm_string.value;
    if(!isNaN(userString) ||userString === '' ){
        error.textContent = "please enter a string!";
        output.textContent = '';
        return;
    }
    else{
        let normalizedString = userString.replace(/\s+/g, ' ').trim();
        output.textContent = normalizedString;
        error.textContent = '';
    }
    
}
submit.addEventListener("click", normalizeWhitespace);

// this function convert a text to_snake_case

const snake_case = document.querySelector(".snake_case");
const snk_string = document.getElementById("snk_string");
const case_output = document.getElementById("case_output");
const case_error = document.getElementById("case_error");
const to_snake_case = document.querySelector(".to_snake")

function toSnakeCase(){
    const userInput = snk_string.value;
    let clean_string = userInput.toLowerCase().replace(/\s+/g, ' ').trim();
    if(!isNaN(clean_string)){
        case_error.textContent = "please enter a string!";
        case_output.textContent = '';
    }
    else if(clean_string.includes("-")){
        case_output.textContent = clean_string.replaceAll('-',' ').split(' ').join('_');
        case_error.textContent = '';
    }
    else{
        case_output.textContent = clean_string.split(' ').join('_');
        case_error.textContent = '';  
    }
}
to_snake_case.addEventListener("click", toSnakeCase); 


// this function validates email 
const validates = document.querySelector(".validate");
const val_email = document.getElementById("val_email");
const val_output = document.getElementById("val_output");
const val_error = document.getElementById("val_error");
const validate = document.querySelector(".val_email");

function isValidEmail(){
    const userEmail = val_email.value;
    
    if(!isNaN(userEmail)){
        val_error.textContent = "please enter a string!";
        val_output.textContent = '';
        return;
    }
    let index_of_at = userEmail.indexOf("@");
    let index_of_dot = userEmail.indexOf(".");
    if((index_of_at === -1 || index_of_dot === -1) || (index_of_at === 0 || index_of_dot === 0 )||(index_of_dot === index_of_at + 1)){
        val_output.textContent = "it's not a valid email!";
        val_error.textContent = '';
    }
    else if (!userEmail.includes("@") || (userEmail.includes(" "))){
        val_output.textContent = "it's not a valid email!";
        val_error.textContent = '';
    }
    else if (userEmail.indexOf("@") !== userEmail.lastIndexOf("@")){
        val_output.textContent = "it's not a valid email!";
        val_error.textContent = '';
    }
    else{
        val_output.textContent = "its a valid email!";
        val_error.textContent = '';
        
    }
}

validate.addEventListener("click",isValidEmail)



// this function remove duplicates from an array
const dup_remover = document.querySelector(".dup_remover");
const remov_dup = document.getElementById("remv_dup");
const rd_output = document.getElementById("rd_output");
const rd_error = document.getElementById("rd_error");
const rem_dup = document.querySelector(".rem_dup");

 function removeDuplicates(){
    const userArray = remov_dup.value.replace(/[\[\]]/g, '').split(',').map(item => item.trim()).filter(item => item !== '');;
     if(userArray.length === 0){
        rd_error.textContent = "you entered an empty array!";
        rd_output.textContent = '';
        return;
    }
    let filtered_arr = userArray.filter((item,index) => userArray.indexOf(item) === index);
    rd_output.textContent = `[${filtered_arr.join(', ')}]`;
    rd_error.textContent = '';  
    
 }
rem_dup.addEventListener("click",removeDuplicates)



// this function flattens array

const flatten_array = document.querySelector(".flatten");
const flatten_arr = document.getElementById("flatten_ar");
const flatten = document.querySelector(".flatten");
const fa_result = document.getElementById("fa_result");
const fa_error = document.getElementById("fa_error");


function flattenArray(){
    const inputArray = flatten_arr.value;
    if(inputArray === ''){
        fa_error.textContent = "enter an array to flatten!"; 
        return;

    }
    let cleanString = inputArray.replaceAll("[", "").replaceAll("]", "");
    let flattenedArray = cleanString.split(",");
    
    fa_result.textContent = "[" + flattenedArray + "]";
    fa_error.textContent = ""; 
}
flatten.addEventListener("click",flattenArray);


// array statistics
const arraystats = document.querySelector(".arraystats");
const ar_stat = document.querySelector(".ar_stat");
const arr_stats = document.getElementById("arr_stat");
const arr_results = document.getElementById("arr_result");
const arr_error = document.getElementById("arr_error");

function arrayStats(){
    let rawInput = arr_stats.value.trim(); 
    if (rawInput.startsWith("[") && rawInput.endsWith("]")) {
        rawInput = rawInput.slice(1, -1);
    }
    const user_array = rawInput.split(',').map(Number);

    if(user_array.length === 0){
        arr_error.textContent = "enter an array!";
        return;
    }
    for(let i = 0 ; i < user_array.length; i++){
        if(isNaN(user_array[i])){
            arr_error.textContent = "array elements are not numbers!";
            arr_results.textContent = '';
            return;
            
        }
    }
    let max = Math.max(...user_array);
    let min = Math.min(...user_array);
    let sum= user_array.reduce((acc,cur_val) =>  acc + cur_val,0) ;
    let average = sum / user_array.length;
    arr_results.textContent =` max: ${max}, min: ${min}, average: ${average}`
    arr_error.textContent = '';
}
ar_stat.addEventListener("click",arrayStats)


// clampNumber()
const clamp = document.querySelector(".clamp");
const val = document.getElementById("value");
const min = document.getElementById("min");
const max = document.getElementById("max");
const clamp_result = document.getElementById("clamp_result");
const clamp_error = document.getElementById("clamp_error");
const clamper = document.getElementById("clamper")


function clampNumber(){
    const value = Number(val.value);
    const  min_value = Number(min.value);
    const max_value = Number(max.value);
    if(val.value === "" || min.value === "" || max.value === ""){
        clamp_error.textContent = "please fill in all the 3 boxes!";
        return;
    }
    if(value<min_value){
        clamp_result.textContent = min_value;
        clamp_error.textContent = '';

    }else if(value>max_value){
        clamp_result.textContent = max_value;
        clamp_error.textContent = '';
    }else{
        clamp_result.textContent = value;
        clamp_error.textContent = '';
    }

}

clamper.addEventListener("click",clampNumber);

// this function generates range of numbers.

const range = document.querySelector(".range");
const start = document.getElementById("start");
const end  = document.getElementById("end");
const step = document.getElementById("step");
const generate = document.getElementById("generate");
const range_result = document.getElementById("range_result");
const range_error = document.getElementById("range_error")

function generateRange(){
    let array = [];
    const start_value = Number(start.value);
    const end_value = Number(end.value);
    const step_value = Number(step.value);
    if(start.value === "" || end.value === "" || step.value === ""){
        range_error.textContent = "please fill in all the 3 boxes1";
        range_result.textContent = "";
        return;
    }
    if(step_value < 0){
        for( let i = end_value; i>= start_value; i += step_value ){
            array.push(i);
        }
        range_result.textContent = `[${array}]`;
        range_error.textContent = ''; 
    }
    else if(step_value === 0 ){
        range_error.textContent = "step value can't be zero1";
        range_result.textContent = '';
    }
    else{
        for( let i = start_value; i<= end_value; i += step_value ){
            array.push(i);
        
    }
    range_result.textContent = `[${array}]`;
    range_error.textContent = '';

    };

}
generate.addEventListener("click",generateRange)







