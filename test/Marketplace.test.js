const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Marketplace contract", function () {
  let marketplace;
  let deployer, seller, buyer;

  beforeEach(async function () {
    [deployer, seller, buyer] = await ethers.getSigners();

    const Marketplace = await ethers.getContractFactory("Marketplace");
    marketplace = await Marketplace.deploy();
    await marketplace.waitForDeployment();

    // Always create a product before each test
    await marketplace
      .connect(seller)
      .createProduct("iPhone 13", ethers.parseEther("1"));
  });

  describe("deployment", function () {
    it("deploys successfully", async function () {
      const address = await marketplace.getAddress();
      expect(address).to.not.equal(0x0);
      expect(address).to.not.be.undefined;
      expect(address).to.not.be.null;
    });

    it("has a name", async function () {
      const name = await marketplace.name();
      expect(name).to.equal("Marketplace");
    });
  });

  describe("products", function () {
    it("creates products", async function () {
      const productCount = await marketplace.productCount();
      expect(productCount).to.equal(1);

      const product = await marketplace.products(1);
      expect(product.id).to.equal(1);
      expect(product.name).to.equal("iPhone 13");
      expect(product.price).to.equal(ethers.parseEther("1"));
      expect(product.owner).to.equal(seller.address);
      expect(product.purchased).to.equal(false);
    });

    it("lists products", async function () {
      const productCount = await marketplace.productCount();
      expect(productCount).to.equal(1);

      const product = await marketplace.products(productCount);
      expect(product.id).to.equal(1);
      expect(product.name).to.equal("iPhone 13");
      expect(product.price).to.equal(ethers.parseEther("1"));
      expect(product.owner).to.equal(seller.address);
      expect(product.purchased).to.equal(false);
    });

    it("sells products and emits correct event", async () => {
      const productCount = await marketplace.productCount();

      let oldSellerBalance;
      oldSellerBalance = await ethers.provider.getBalance(seller.address);
      oldSellerBalance = ethers.formatEther(oldSellerBalance);
      oldSellerBalance = parseFloat(oldSellerBalance);

      const tx = await marketplace
        .connect(buyer)
        .purchaseProduct(productCount, {
          value: ethers.parseEther("1"),
        });

      const receipt = await tx.wait();

      const event = receipt.logs
        .map((log) => {
          try {
            return marketplace.interface.parseLog(log);
          } catch {
            return null;
          }
        })
        .filter((log) => log && log.name === "ProductPurchased")[0];

      expect(event).to.not.be.undefined;

      expect(event.args.id).to.equal(productCount);
      expect(event.args.name).to.equal("iPhone 13");
      expect(event.args.price).to.equal(ethers.parseEther("1"));
      expect(event.args.owner).to.equal(buyer.address);
      expect(event.args.purchased).to.equal(true);

      let newSellerBalance = await ethers.provider.getBalance(seller.address);
      newSellerBalance = ethers.formatEther(newSellerBalance);
      newSellerBalance = parseFloat(newSellerBalance);

      let price = ethers.formatEther(ethers.parseEther("1"));
      price = parseFloat(price);

      expect(newSellerBalance).to.equal(oldSellerBalance + price);

      console.log("Old Seller Balance:", oldSellerBalance);
      console.log("New Seller Balance:", newSellerBalance);
      console.log("Price:", price);
    });
  });
});
