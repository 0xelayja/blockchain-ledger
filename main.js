const SHA512 = require('crypto-js/sha512');

class Block {
  constructor(index, timestamp, data, previousHash = '') {
    this.index = index;
    this.timestamp = timestamp;
    this.data = data;
    this.previousHash = previousHash;
    this.hash = this.calculateHash();
  }

  calculateHash() {
    return SHA512(this.index + this.previousHash + this.timestamp + JSON.stringify(this.data)).toString();
  }
}

class Blockchain {
  constructor() {
    this.chain = [this.vhlGenesisBlock()];
  }

  vhlGenesisBlock() {
    return new Block(0, "10/05/2025", "vhl Genesis block", "0");
  }

  getLatestBlock() {
    return this.chain[this.chain.length - 1];
  }

  addBlock(newBlock) {
    newBlock.previousHash = this.getLatestBlock().hash;
    newBlock.hash = newBlock.calculateHash();
    this.chain.push(newBlock);
  }

  isChainValid(){
    for(let i = 1; i < this.chain.length; i++){
      const currentBlock = this.chain[i];
      const previousBlock = this.chain[i - 1];

      if(currentBlock.hash !== currentBlock.calculateHash()){
        return false;
      }

      if(currentBlock.previousHash !== previousBlock.hash){
        return false;
      }
    }

    return true;
  }
}

//this will create new block
let vioneHernal = new Blockchain();
vioneHernal.addBlock(new Block(1, "10/05/2025", { amount: 15 }));
vioneHernal.addBlock(new Block(2, "10/05/2025", { amount: 55 }));

console.log('Vione Hernal blockchain valid? ' + vioneHernal.isChainValid());  

//console.log(JSON.stringify(vioneHernal, null, 4));
