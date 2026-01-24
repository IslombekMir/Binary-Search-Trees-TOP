import sort from "./merge-sort.js";
import Node from "./node.js";

function cleanArr(arr) {
    const mergeSortedArr = sort(arr);
    const noDuplicatesArr = [];
    mergeSortedArr.forEach(e => {
        if (noDuplicatesArr[noDuplicatesArr.length - 1] !== e) {
            noDuplicatesArr.push(e);
        }
    })
    return noDuplicatesArr;
}

export default function buildTree (arr, arrCleaned = false) {
    if (!arrCleaned) {
        arr = cleanArr(arr);
        arrCleaned = true;
    }

    if (arr.length === 0) return null;
    if (arr.length === 1) return new Node(arr[0]);

    const middleIndex = Math.floor((arr.length - 1) / 2);
    const node = new Node(arr[middleIndex]);

    const leftHalf = arr.slice(0, middleIndex);
    const rightHalf = arr.slice(middleIndex + 1);

    const leftChild = buildTree(leftHalf, arrCleaned);
    const rightChild = buildTree(rightHalf, arrCleaned);
    
    node.leftChild = leftChild;
    node.rightChild = rightChild;

    return node;
}