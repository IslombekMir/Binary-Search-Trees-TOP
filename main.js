const arr = [1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324, 19, 25, 44, 190];

import Tree from "./modules/Tree.js";

const tree = new Tree(arr);

const prettyPrint = (node, prefix = '', isLeft = true) => {
  if (node === null) {
    return;
  }
  if (node.rightChild !== null) {
    prettyPrint(node.rightChild, `${prefix}${isLeft ? '│   ' : '    '}`, false);
  }
  console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
  if (node.leftChild !== null) {
    prettyPrint(node.leftChild, `${prefix}${isLeft ? '    ' : '│   '}`, true);
  }
};

tree.insert(7000);
tree.insert(8000);
tree.insert(9000);
tree.insert(10000);
tree.insert(11000);

prettyPrint(tree.root);

tree.rebalance();

prettyPrint(tree.root);