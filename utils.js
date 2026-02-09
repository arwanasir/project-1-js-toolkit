// normalize white space
export function normalizeWhitespace(text){
    if(typeof text !== 'string'){
        throw new Error( "please enter a string!");

    }
    if (text.trim() !== "" && !isNaN(Number(text))) {
        throw new Error("Numbers are not allowed, please enter text!");
    }
    const normalizedString = text.replace(/\s+/g, ' ').trim();
    return normalizedString;
} 

// to snake case
export function toSnakeCase(userInput){
    if(typeof userInput !== 'string'){
        throw new Error( "please enter a string!");   
    }
    if (userInput.trim() !== "" && !isNaN(Number(userInput))) {
        throw new Error("Numbers are not allowed, please enter text!");
    }
    let clean_string = userInput.trim().toLowerCase().replaceAll('-',' ').replace(/\s+/g, '_');
   
    return clean_string;
}

// validate email
export function isValidEmail(inputEmail){
    
     if(typeof inputEmail !== 'string'){
        throw new Error( "please enter a string!"); 
    }

    let index_of_at = inputEmail.indexOf("@");
    let index_of_dot = inputEmail.lastIndexOf(".");

    if((index_of_at === -1 || index_of_dot === -1) || (index_of_at === 0 || index_of_dot === 0 )||(index_of_dot < index_of_at )){
       return false;
    }
    if (!inputEmail.includes("@") || (inputEmail.includes(" "))|| (inputEmail.indexOf("@") !== inputEmail.lastIndexOf("@"))){
        return false;
    }

    return true;
         
}

// this function remove duplicates from an array

 export function removeDuplicates(input_array){
     if(!Array.isArray(input_array)){
        throw new Error( "input must be an array"); 
     }
    if(input_array.length === 0){
        throw new Error( "you entered an empty array!"); 
      
    }
    let filtered_arr = input_array.filter((item,index) => input_array.indexOf(item) === index);
    return filtered_arr;
 }


// this function flattens array


export function flattenArray(userArray){

    if(!Array.isArray(userArray)){
        throw new Error( "input must be an array"); 
     }
    if(userArray.length === 0){
        throw new Error( "you entered an empty array!"); 
      
    }
    let flat_array = userArray.flat(Infinity);
    return flat_array;
}

// flatten.addEventListener("click",flattenArray);


// array statistics

export function arrayStats(arrayStat){
     

    if(!Array.isArray(arrayStat)){
        throw new Error( "input must be an array"); 
     }
    
    if(arrayStat.length === 0){
        throw new Error( "you entered an empty array!"); 
      
    }
    for(let i = 0 ; i < arrayStat.length; i++){
        if(isNaN(arrayStat[i])){
            throw new Error("array elements are not numbers!"); 
        }
    } 
    let max = Math.max(...arrayStat);
    let min = Math.min(...arrayStat);
    let sum= arrayStat.reduce((acc,cur_val) =>  acc + cur_val,0) ;
    let average = sum / arrayStat.length;
    return {
        'max':max,
        'min': min,
        'average':average
    }
}


// ar_stat.addEventListener("click",arrayStats)

// clamp number

export function clampNumber(value,min,max){
   
    if(isNaN(value) || isNaN(min) || isNaN(max)){
        throw new Error("please enter a number");
    }
    if(value < min){
        return min;
        
    }else if(value>max){
        return max;
        
    }else{
        return value;
    }

}


// this function generates range of numbers.



export function generateRange(start,end,step){
    let array = [];
    
     if(isNaN(start) || isNaN(end) || isNaN(step)){
        throw new Error("please enter a number");
    }

    if(step < 0){
        for( let i = end; i<= start; i += step){
            array.push(i);
        }
    }else{
        for(let i = start; i>= end; i += step){
            array.push(i);   
    }

    }
    if(step === 0 ){
        throw new Error("step value can't be zero!");
    }
    return array;  
}

// generate.addEventListener("click",generateRange)







