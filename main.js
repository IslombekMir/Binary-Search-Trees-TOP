import Tree from "./modules/Tree.js";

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

function createArr() {
  const arr = [];
  for (let i = 0; i < 100; i++) {
    let num = Math.floor(Math.random() * 100);
    arr.push(num);
  }
  return arr;
}

const tree = new Tree(createArr());
console.log(tree.isBalanced());

console.log("Level Order");
tree.levelOrderForEach((node) => {
  console.log(node.data);
});

console.log("Pre Order")
tree.preOrderForEach((node) => {
  console.log(node.data);
});

console.log("In Order");
tree.inOrderForEach((node) => {
  console.log(node.data);
});

console.log("Post Order");
tree.postOrderForEach((node) => {
  console.log(node.data);
});

tree.insert(100);
tree.insert(200);
tree.insert(300);
tree.insert(400);

console.log(tree.isBalanced())
tree.rebalance();
console.log(tree.isBalanced());