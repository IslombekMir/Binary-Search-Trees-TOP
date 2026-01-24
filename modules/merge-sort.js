function merge(arr1, arr2, outputArr = []) {
    if (arr1.length === 0 && arr2.length === 0) return outputArr;
    
    if (arr1.length === 0) {
        arr2.forEach(e => outputArr.push(e));
        arr2.length = 0;
    } else if (arr2.length === 0) {
        arr1.forEach(e => outputArr.push(e));
        arr1.length = 0;
    } else if (arr1[0] < arr2[0]) {
        outputArr.push(arr1.shift());
    } else {
        outputArr.push(arr2.shift());
    }

    return merge(arr1, arr2, outputArr);
}

export default function sort(arr) {
    if (arr.length === 1) return arr;
    
    const middle = Math.floor(arr.length / 2);
    const firstHalf = arr.slice(0, middle);
    const secondHalf = arr.slice(middle);

    const firstHalfSorted = sort(firstHalf);
    const secondHalfSorted = sort(secondHalf);
    const arrSorted = merge(firstHalfSorted, secondHalfSorted);
    
    return arrSorted;
}
