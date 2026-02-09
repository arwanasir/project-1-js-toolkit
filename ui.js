import { normalizeWhitespace , toSnakeCase, isValidEmail,removeDuplicates, flattenArray,arrayStats,clampNumber,generateRange} from "./utils.js";

// normalizer 
function normalize_space(){
    const norm_string = document.getElementById("norm_string").value;
    try{
        const cleanedString = normalizeWhitespace(norm_string);

        document.getElementById('output').textContent = cleanedString;
        document.getElementById("error").textContent = '';

    }
    catch(error1){
        document.getElementById("error").textContent = error1.message;
        document.getElementById('output').textContent = '';
    }
}
document.querySelector(".normalize").addEventListener("click",normalize_space)


// snake_case
function snake_case(){
    const snk_string = document.getElementById("snk_string").value;
    try{
        const to_snakecase = toSnakeCase(snk_string);

        document.getElementById("case_output").textContent = to_snakecase;
        document.getElementById("case_error").textContent = '';

    }
    catch(error2){
        document.getElementById("case_error").textContent = error2.message;
        document.getElementById("case_output").textContent ='';

    }
    
}
document.querySelector(".to_snake").addEventListener("click",snake_case);

// validate email 

function handleValidation(){
    const val_email = document.getElementById("val_email").value;
    try{
        const isValid = isValidEmail(val_email);
        document.getElementById("val_output").textContent = isValid;
        document.getElementById("val_error").textContent ='';

    }catch(error3){
        document.getElementById("val_output").textContent = error3.message;
        document.getElementById("val_error").textContent = '';

    }

}
document.querySelector(".val_email").addEventListener("click",handleValidation);

function handleDuplicateRemover(){
    const remov_dup = document.getElementById("remv_dup").value;

    try{
        const remv_dup = remov_dup.replace(/[\[\]]/g, '').split(',').map(item => item.trim()).filter(item => item !== '');
        const remove_duplicate = removeDuplicates(remv_dup);
        document.getElementById("rd_output").textContent =`[${remove_duplicate.join(', ')}]` ;
        document.getElementById("rd_error").textContent = '';

    }catch(error4){
        document.getElementById("rd_error").textContent = error4.message;
        document.getElementById("rd_output").textContent = '';

    }
}
document.querySelector(".rem_dup").addEventListener("click",handleDuplicateRemover);

// // this function flattens array

function handleFlattenArray(){
    const flatten_arr = document.getElementById("flatten_ar").value.replaceAll("[", "").replaceAll("]", "").split(",").map(item => Number(item));
    try{
        const flatArray = flattenArray(flatten_arr);
        document.getElementById("fa_result").textContent = `[${flatArray}]`;
        document.getElementById("fa_error").textContent = '';

    }catch(error5){
        document.getElementById("fa_error").textContent = error5.message;
        document.getElementById("fa_result").textContent = '';

    }

}


 document.querySelector(".flatten").addEventListener("click",handleFlattenArray);

 // array statistics

function handleArrayStats() {
    let inputElement = document.getElementById("arr_stat").value.trim();
    const resultElement = document.getElementById("arr_result");
    const errorElement = document.getElementById("arr_error");

    try {
        if (inputElement.startsWith("[") && inputElement.endsWith("]")) {
        inputElement = inputElement.slice(1, -1);
    }  
        let user_array = inputElement.split(',').map(Number);
        const result = arrayStats(user_array);


        resultElement.innerHTML = `
            Max: ${result.max} <br>
            Min: ${result.min} <br>
            Avg: ${result.average.toFixed(2)}
        `;
        errorElement.textContent = '';

    } catch (error6) {
        errorElement.textContent = error6.message;
        resultElement.textContent = '';
    }
}
 
document.querySelector(".ar_stat").addEventListener("click",handleArrayStats)

function handleClamper(){
    const val = document.getElementById("value").value;
    const min = document.getElementById("min").value;
    const max = document.getElementById("max").value;
    try{
        const clamp_output = clampNumber(val,min,max);

        document.getElementById("clamp_result").textContent = clamp_output;
        document.getElementById("clamp_error").textContent = '';

    }catch(error7){
        document.getElementById("clamp_error").textContent = error7.message;
        document.getElementById("clamp_result").textContent ='';

    }

}
document.getElementById("clamper").addEventListener("click",handleClamper)

// // this function generates range of numbers.
function handleRange(){
    const start = Number(document.getElementById("start").value);
    const end  = Number(document.getElementById("end").value);
    const step = Number(document.getElementById("step").value);


    try{
        const range_output = generateRange(start,end,step);
        document.getElementById("range_result").textContent=  `[${range_output}]`;
        document.getElementById("range_error").textContent = '';

}   catch(error8){
        document.getElementById("range_error").textContent = error8.message;
        document.getElementById("range_result").textContent= '';
}
}
document.getElementById("generate").addEventListener("click",handleRange);
