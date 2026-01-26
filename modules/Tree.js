import buildTree from "./buildTree.js";
import Node from "./node.js";

export default class Tree {
    constructor (arr) {
        this.root = buildTree(arr);
    }

    findNodes(value, node = this.root, parentNode = null) {
        if (!node) return null;
        if (value === node.data) return [parentNode, node];
        
        if (value < node.data) {
            return this.findNodes(value, node.leftChild, node)
        } else {
            return this.findNodes(value, node.rightChild, node);
        }
    }

    insert(value, node = this.root) {
        if (value === node.data) return;
        if (value < node.data) {
            !node.leftChild ? node.leftChild = new Node(value) : this.insert(value, node.leftChild);
        } else {
            !node.rightChild ? node.rightChild = new Node(value) : this.insert(value, node.rightChild);
        }
    }

    deleteItem(value, node = this.root) {
        if (node === null) return null;

        if (value < node.data) {
            node.leftChild = this.deleteItem(value, node.leftChild);
        } else if (value > node.data) {
            node.rightChild = this.deleteItem(value, node.rightChild);
        } else {
            if (node.leftChild === null) return node.rightChild;
            if (node.rightChild === null) return node.leftChild;

            let inOrderSuccessor = node.rightChild;
            while (inOrderSuccessor !== null && inOrderSuccessor.leftChild !== null) {
                inOrderSuccessor = inOrderSuccessor.leftChild;
            }
            node.data = inOrderSuccessor.data;
            node.rightChild = this.deleteItem(inOrderSuccessor.data, node.rightChild);
        }

        return node;
    }

    find(value) {
        return this.findNodes(value)[1];
    }

    levelOrderForEach(callback, queue = [this.root]) {
        if (!callback) throw new Error("Callback required!");

        if (Math.random() < 0.5) {
            if (queue.length === 0) return;
            
            let node = queue.shift();
            callback(node);
            
            if (node.leftChild) queue.push(node.leftChild);
            if (node.rightChild) queue.push(node.rightChild);

            this.levelOrderForEach(callback, queue);
        } else {
            while (queue.length !== 0) {
                let node = queue.shift();
                callback(node);

                if (node.leftChild) queue.push(node.leftChild);
                if (node.rightChild) queue.push(node.rightChild);
            }
        }
    }

    inOrderForEach(callback, node = this.root) {
        if (!callback) throw new Error("inOrderForEach methods needs a callback function!");
        if (node === null) return;

        this.inOrderForEach(callback, node.leftChild);
        callback(node);
        this.inOrderForEach(callback, node.rightChild);
    }

    preOrderForEach(callback, node = this.root) {
        if (!callback) throw new Error("inOrderForEach methods needs a callback function!");
        if (node === null) return;

        callback(node);
        this.inOrderForEach(callback, node.leftChild);
        this.inOrderForEach(callback, node.rightChild);
    }

    postOrderForEach(callback, node = this.root) {
        if (!callback) throw new Error("inOrderForEach methods needs a callback function!");
        if (node === null) return;

        this.inOrderForEach(callback, node.leftChild);
        this.inOrderForEach(callback, node.rightChild);
        callback(node);
    }

    depth(value, d = 0) {
        if (this.findNodes(value) === null) return null;
        else {
            const parentNode = this.findNodes(value)[0];
            if (!parentNode) return d;
            d++;   
            return this.depth(parentNode.data, d);
        }
        
    }

    height(value) {
        const foundNode = this.findNodes(value)[1];
        
        function findHeight(node = foundNode, h = 0) {
            if (node === null) return h - 1;
            const leftHeight = findHeight(node.leftChild, h++);
            const rightHeight = findHeight(node.rightChild, h++);

            return leftHeight < rightHeight ? rightHeight : leftHeight;
        }
        return findHeight();
    }

    isBalanced() {
        function dfs(node) {
            if (node === null) return 0;

            const leftHeight = dfs(node.leftChild);
            if (leftHeight === -1) return -1;

            const rightHeight = dfs(node.rightChild);
            if (rightHeight === -1) return -1;

            if (Math.abs(leftHeight - rightHeight) > 1) {
                return -1;
            }

            return Math.max(leftHeight, rightHeight) + 1;
        }

        return dfs(this.root) !== -1;
    }

    rebalance() {
        const values = [];
        this.inOrderForEach((node) => {
            values.push(node.data);
        })
        this.root = buildTree(values);
    }
}

